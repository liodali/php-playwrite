import { join, normalize } from "node:path";
import { lessons } from "./lessons";
import { runPhp, MAX_CODE } from "./runner";
import { take, clientIp } from "./ratelimit";

const ui = join(import.meta.dir, "..", "ui");
const json = (d: unknown, status = 200, headers?: Record<string, string>) => Response.json(d, { status, headers });
const byId = (id: unknown) => lessons.find((l) => l.id === Number(id));
const body = async (req: Request): Promise<any> => {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_CODE + 1024) return null;
  try { return await req.json(); } catch { return null; }
};

Bun.serve({
  maxRequestBodySize: MAX_CODE + 1024,
  port: Number(process.env.PORT ?? 3000),
  hostname: process.env.HOST ?? "127.0.0.1", // runs arbitrary PHP: keep it local
  async fetch(req, server) {
    const { pathname } = new URL(req.url);

    if ((pathname === "/api/run" || pathname === "/api/check") && req.method === "POST") {
      const wait = take(clientIp(req, server.requestIP(req)?.address));
      if (wait) return json({ out: "", err: `Too many runs: wait ${wait}s (or switch to "In browser", which has no limit).` }, 429, { "retry-after": String(wait) });
    }

    if (pathname === "/healthz") return new Response("ok");

    if (pathname === "/api/lessons")
      return json(lessons.map(({ solution, ...l }) => l));

    if (pathname === "/api/solution" ) {
      const l = byId(new URL(req.url).searchParams.get("id"));
      return l ? json({ solution: l.solution }) : json({ error: "unknown" }, 404);
    }

    if (pathname === "/api/run" && req.method === "POST") {
      const b = await body(req);
      if (!b) return json({ error: "bad request" }, 400);
      return json(await runPhp(String(b.code ?? "")));
    }

    if (pathname === "/api/check" && req.method === "POST") {
      const b = await body(req);
      if (!b) return json({ error: "bad request" }, 400);
      const { id, code } = b;
      const l = byId(id);
      if (!l) return json({ error: "unknown" }, 404);
      const r = await runPhp(String(code));
      return json({ ...r, pass: r.out === l.expected.trimEnd(), expected: l.expected });
    }

    // Service worker must be served from / to control the whole origin.
    if (pathname === "/sw.js")
      return new Response(Bun.file(join(ui, "dist", "sw.js")), { headers: { "cache-control": "no-cache", "content-type": "text/javascript" } });

    if (pathname.startsWith("/dist/")) {
      const f = Bun.file(join(ui, "dist", normalize(pathname.slice(6)).replace(/^(\.\.[/\\])+/, "")));
      if (await f.exists()) return new Response(f, { headers: { "cache-control": "public, max-age=3600" } });
      return new Response("not found", { status: 404 });
    }

    return new Response(Bun.file(join(ui, "index.html")));
  },
});
console.log(`PHP playground: http://localhost:${process.env.PORT ?? 3000}`);
