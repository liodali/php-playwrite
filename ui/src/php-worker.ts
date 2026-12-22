// Runs PHP 8.3 (WebAssembly) off the main thread. The page terminates this worker on timeout.
import { PHP, setPhpIniEntries } from "@php-wasm/universal";
import { loadWebRuntime } from "@php-wasm/web";

const ready = (async () => {
  const php = new PHP(await loadWebRuntime("8.3"));
  php.mkdir("/tmp");
  await setPhpIniEntries(php, { html_errors: 0, display_errors: 1, error_reporting: "E_ALL", memory_limit: "256M", "fiber.stack_size": "256K" });
  return php;
})();

self.onmessage = async (e: MessageEvent<{ id: number; code: string }>) => {
  const { id, code } = e.data;
  try {
    const php = await ready;
    if (id === 0) return postMessage({ id, out: "", err: "" }); // warm-up ping
    const dir = `/tmp/run-${id}`;
    php.mkdir(dir);
    php.writeFile(`${dir}/main.php`, code);
    const r = await php.run({ scriptPath: `${dir}/main.php` });
    try { php.rmdir(dir, { recursive: true }); } catch {}
    postMessage({ id, out: r.text.trimEnd(), err: (r.errors ?? "").trim() });
  } catch (err: any) {
    postMessage({ id, out: "", err: String(err?.message ?? err) });
  }
};
