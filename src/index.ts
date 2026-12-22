import { existsSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { lessons, type Lesson } from "./lessons";

const root = join(import.meta.dir, "..");
const dir = join(root, "exercises");
const progressFile = join(root, ".progress.json");
const runtime =
  process.env.RUNTIME ?? (Bun.which("docker") ? "docker" : "podman");
const image = "php:8.3-cli";

const pad = (n: number) => String(n).padStart(2, "0");
const file = (l: Lesson) => join(dir, `${pad(l.id)}.php`);
const done: number[] = existsSync(progressFile)
  ? JSON.parse(readFileSync(progressFile, "utf8"))
  : [];

async function runPhp(path: string) {
  const p = Bun.spawn(
    [
      runtime,
      "run",
      "--rm",
      "-v",
      `${dir}:/app`,
      "-w",
      "/app",
      image,
      "php",
      path.split("/").pop()!,
    ],
    { stdout: "pipe", stderr: "pipe" },
  );
  const [out, err] = await Promise.all([
    new Response(p.stdout).text(),
    new Response(p.stderr).text(),
  ]);
  await p.exited;
  return { out: out.trimEnd(), err: err.trim() };
}

function find(arg?: string) {
  const l = lessons.find((x) => x.id === Number(arg));
  if (!l) {
    console.log("Unknown lesson id");
    process.exit(1);
  }
  return l;
}

const [cmd, arg] = process.argv.slice(2);

if (!cmd) {
  let track = "";
  for (const l of lessons) {
    if (l.track !== track) {
      track = l.track;
      console.log(`\n== ${track} ==`);
    }
    console.log(` ${done.includes(l.id) ? "✓" : " "} ${l.id}. ${l.title}`);
  }
  console.log("\nbun play <id> to start, bun play check <id> to test");
} else if (cmd === "check") {
  const l = find(arg);
  if (!existsSync(file(l))) {
    console.log(`Run: bun play ${l.id}`);
    process.exit(1);
  }
  const { out, err } = await runPhp(file(l));
  if (out === l.expected.trimEnd()) {
    console.log("✅ PASS");
    if (!done.includes(l.id))
      writeFileSync(progressFile, JSON.stringify([...done, l.id]));
  } else {
    console.log(`❌ FAIL\n--- expected\n${l.expected}\n--- got\n${out}`);
    if (err) console.log(`--- stderr\n${err}`);
    process.exit(1);
  }
} else if (cmd === "solution") {
  console.log(find(arg).solution);
} else if (cmd === "selftest") {
  mkdirSync(dir, { recursive: true });
  let bad = 0;
  for (const l of lessons) {
    const f = join(dir, `_selftest.php`);
    writeFileSync(f, l.solution);
    const { out, err } = await runPhp(f);
    const ok = out === l.expected.trimEnd();
    if (!ok) bad++;
    console.log(
      `${ok ? "ok  " : "FAIL"} ${l.id}. ${l.title}${ok ? "" : `\n${out}\n${err}`}`,
    );
  }
  process.exit(bad ? 1 : 0);
} else {
  const l = find(cmd);
  mkdirSync(dir, { recursive: true });
  if (!existsSync(file(l))) writeFileSync(file(l), l.starter);
  console.log(
    `# ${l.id}. ${l.title}\n\n${l.task}\n\nEdit: exercises/${pad(l.id)}.php\nThen: bun play check ${l.id}`,
  );
}
