// Two ways to run PHP: "browser" = PHP 8.3 wasm in a Web Worker (offline, nothing leaves the tab),
// "server" = the sandboxed /api/run endpoint.
export type Result = { out: string; err: string };
const TIMEOUT_MS = 8000;

let worker: Worker | null = null;
let seq = 0;
const pending = new Map<number, (r: Result) => void>();

function spawn() {
  worker = new Worker("/dist/php-worker.js", { type: "module" });
  worker.onmessage = (e) => { pending.get(e.data.id)?.(e.data); pending.delete(e.data.id); };
  return worker;
}

/** Download + compile PHP ahead of the first Run (and cache it for offline). */
export const warmUp = () => new Promise<Result>((res) => { pending.set(0, res); (worker ?? spawn()).postMessage({ id: 0, code: "" }); });

export function runInBrowser(code: string): Promise<Result> {
  const w = worker ?? spawn();
  const id = ++seq;
  return new Promise((res) => {
    const t = setTimeout(() => {
      // Infinite loop etc.: kill the worker; the next run gets a fresh PHP.
      w.terminate(); worker = null;
      for (const r of pending.values()) r({ out: "", err: "[killed: time limit 8s]" });
      pending.clear();
    }, TIMEOUT_MS);
    pending.set(id, (r) => { clearTimeout(t); res(r); });
    w.postMessage({ id, code });
  });
}

export async function runOnServer(code: string): Promise<Result> {
  const r = await fetch("/api/run", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code }) });
  if (r.status === 429) return r.json();
  if (!r.ok) return { out: "", err: `server error ${r.status}` };
  return r.json();
}
