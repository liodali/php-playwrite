// Builds the offline client into ui/dist: PHP 8.3 wasm worker, sqlite-wasm, app, lessons.json, service worker.
import { cpSync, rmSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { lessons } from "./src/lessons";

const out = "ui/dist";
// Custom PHP 8.3 build with Fiber support (see vendor/php-wasm/README.md). Falls back to the npm binary.
const VENDOR = "vendor/php-wasm/asyncify";
const vendored = (await Bun.file(`${VENDOR}/php_8_3.js`).exists()) ? VENDOR : null;
console.log(vendored ? "using vendored PHP wasm (Fibers enabled)" : "using npm PHP wasm");
rmSync(out, { recursive: true, force: true });

const phpWasmPlugin: Bun.BunPlugin = {
  name: "php-wasm",
  setup(b) {
    // Only ship PHP 8.3; every other version loader becomes an empty stub.
    b.onResolve({ filter: /^@php-wasm\/web-(?!8-3$)[\d-]+$/ }, (a) => ({ path: a.path, namespace: "stub" }));
    // Force the asyncify build: works in every browser (JSPI gives nothing extra here) and ships one binary.
    b.onResolve({ filter: /^wasm-feature-detect$/ }, (a) => ({ path: a.path, namespace: "nojspi" }));
    b.onLoad({ filter: /.*/, namespace: "nojspi" }, () => ({ contents: "export const jspi = async () => false;", loader: "js" }));
    // Swap the npm loader for the vendored one (same API, rebuilt wasm).
    if (vendored) b.onLoad({ filter: /web-8-3\/asyncify\/php_8_3\.js$/ }, async () => ({ contents: await Bun.file(`${vendored}/php_8_3.js`).text(), loader: "js" }));
    b.onResolve({ filter: /^(node:)?worker_threads$/ }, (a) => ({ path: a.path, namespace: "stub" })); // Node-only branch
    b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export {}", loader: "js" }));
    // Vite-style `import x from "./file?url"` → emit as an asset and return its URL.
    b.onResolve({ filter: /\?url$/ }, (a) => ({ path: join(dirname(a.importer), a.path.replace(/\?url$/, "")) }));
  },
};

const r = await Bun.build({
  entrypoints: ["ui/src/app.ts", "ui/src/php-worker.ts"],
  outdir: out,
  target: "browser",
  format: "esm",
  splitting: true,
  minify: true,
  naming: { entry: "[name].js", chunk: "c-[hash].js", asset: "a/[name]-[hash].[ext]" },
  loader: { ".wasm": "file", ".dat": "file", ".so": "file", ".la": "file" },
  plugins: [phpWasmPlugin],
});
if (!r.success) { console.error(r.logs); process.exit(1); }

// The PHP loader does new URL("./8_3_37/php_8_3.wasm", import.meta.url); bun doesn't emit those, so copy it.
const wasmDir = vendored ?? "node_modules/@php-wasm/web-8-3/asyncify";
for (const v of readdirSync(wasmDir).filter((d) => /^\d+_\d+_\d+$/.test(d))) cpSync(join(wasmDir, v), join(out, v), { recursive: true });

cpSync("node_modules/@sqlite.org/sqlite-wasm/dist/sqlite3.wasm", join(out, "sqlite3.wasm"));
// intl/ICU get emitted for a lazy import we never trigger: ~40 MB we don't ship.
for (const f of readdirSync(join(out, "a"))) if (/^(intl|icu)-/.test(f)) rmSync(join(out, "a", f));

writeFileSync(join(out, "lessons.json"), JSON.stringify(lessons));

// Service worker precaches every built file + the shell, so the whole playground works offline.
const files: string[] = [];
const walk = (d: string) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) return walk(p);
  if (!p.endsWith("sw.js")) files.push("/dist/" + relative(out, p));
});
walk(out);
const version = Bun.hash(files.join() + Date.now()).toString(36);
writeFileSync("ui/dist/sw.js", `const C="ppw-${version}",F=${JSON.stringify(["/", ...files])};
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.startsWith("/api/"))return;
if(!u.pathname.startsWith("/dist/")){e.respondWith(fetch(e.request).catch(()=>caches.match("/")));return;}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(e.request,c));}return res;})));};`);
const mb = files.reduce((s, f) => s + statSync(join(out, f.slice(6))).size, 0) / 1e6;
console.log(`built ${files.length} files, ${mb.toFixed(1)} MB → ${out}`);
