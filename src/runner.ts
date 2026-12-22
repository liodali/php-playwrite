import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Two modes, never "whatever php is on the host":
//  - PHP_SANDBOX=1 (set only in our Docker image): run the image's php under a locked-down config.
//  - otherwise: throwaway container (no network, mem cap, read-only mount).
const sandboxed = process.env.PHP_SANDBOX === "1";
const runtime = process.env.RUNTIME ?? (Bun.which("docker") ? "docker" : "podman");
const image = "php:8.3-cli-alpine";

export const MAX_CODE = 64 * 1024;
const MAX_OUT = 64 * 1024;
const MAX_CONCURRENT = Number(process.env.MAX_CONCURRENT ?? 4);
const TIMEOUT_MS = 6000;

// Everything that can reach the OS, the network, or other processes.
const DISABLED = [
  "exec", "passthru", "shell_exec", "system", "proc_open", "popen", "proc_nice", "proc_terminate", "proc_get_status",
  "pcntl_exec", "pcntl_fork", "pcntl_signal", "pcntl_alarm",
  "posix_kill", "posix_setuid", "posix_setgid", "posix_seteuid", "posix_setegid", "posix_setsid", "posix_mkfifo", "posix_getpwnam", "posix_getpwuid",
  "putenv", "getenv", "apache_setenv", "mail", "dl", "phpinfo", "ini_restore", "set_include_path",
  "fsockopen", "pfsockopen", "stream_socket_client", "stream_socket_server", "stream_socket_pair", "socket_create", "socket_connect",
  "curl_init", "curl_exec", "curl_multi_init", "curl_multi_exec", "curl_share_init",
  "link", "symlink", "chmod", "chown", "chgrp", "touch", "fileinode", "disk_free_space", "disk_total_space",
].join(",");

const sandboxFlags = (dir: string) => [
  "-n", // ignore php.ini + conf.d
  "-d", `disable_functions=${DISABLED}`,
  "-d", "disable_classes=SplFileObject,Phar,PharData,PharFileInfo,SQLite3",
  "-d", `open_basedir=${dir}`,
  "-d", `sys_temp_dir=${dir}`,
  "-d", "allow_url_fopen=0",
  "-d", "allow_url_include=0",
  "-d", "memory_limit=64M",
  "-d", "max_execution_time=5",
  "-d", "max_input_time=5",
  "-d", "enable_dl=0",
  "-d", "expose_php=0",
  "-d", "display_errors=stderr",
  "-d", "log_errors=0",
  "-d", "zend.assertions=1",
];

let running = 0;

export async function runPhp(code: string): Promise<{ out: string; err: string }> {
  if (code.length > MAX_CODE) return { out: "", err: "code too large" };
  if (running >= MAX_CONCURRENT) return { out: "", err: "server busy, try again in a second" };
  running++;
  const base = join(tmpdir(), "phpbox");
  mkdirSync(base, { recursive: true, mode: 0o700 });
  const d = mkdtempSync(join(base, "run-"));
  writeFileSync(join(d, "main.php"), code);
  // ulimit: CPU seconds, max file size (KB), virtual memory (KB), open files.
  const limits = "ulimit -t 5 -f 1024 -v 524288 -n 64";
  const cmd = sandboxed
    ? ["sh", "-c", `${limits} && exec php "$@"`, "sh", ...sandboxFlags(d), join(d, "main.php")]
    : [runtime, "run", "--rm", "--network=none", "--memory=128m", "--pids-limit=32", "--cap-drop=ALL",
       "--security-opt=no-new-privileges", "--read-only", "-v", `${d}:/app:ro`, "-w", "/app", image, "php", "main.php"];
  try {
    const p = Bun.spawn(cmd, {
      cwd: d,
      env: { PATH: "/usr/local/bin:/usr/bin:/bin", HOME: d, TMPDIR: d }, // no server env leaks into PHP
      stdin: "ignore", stdout: "pipe", stderr: "pipe",
      timeout: TIMEOUT_MS, killSignal: "SIGKILL",
    });
    const [out, err] = await Promise.all([new Response(p.stdout).text(), new Response(p.stderr).text()]);
    await p.exited;
    const clip = (s: string) => (s.length > MAX_OUT ? s.slice(0, MAX_OUT) + "\n…[truncated]" : s);
    const killed = p.signalCode === "SIGKILL" || p.signalCode === "SIGXCPU";
    return { out: clip(out.trimEnd()), err: clip(err.trim()) + (killed ? "\n[killed: time/resource limit]" : "") };
  } finally {
    running--;
    rmSync(d, { recursive: true, force: true });
  }
}
