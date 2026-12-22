# php-playwrite

PHP learning playground: Bun + TS server, shadcn-style UI. PHP runs **in your browser** (PHP 8.3 WebAssembly, works offline) or on a sandboxed server.
Path: Basics → PHP 8 refresher (from `../01-php-refresher-hands-on.md`) → OOP → Async → Sorting → Storing.

## Web UI
    bun run serve                       # http://localhost:3000 (needs docker/podman for PHP)
    bun run podman:build && bun run podman:run   # all-in-one image, PHP sandboxed (see Dockerfile)

Cmd/Ctrl+Enter = Check. Server runs are rate-limited per IP (burst 10, 20/min; `RATE_BURST`, `RATE_PER_MIN`).

## Offline + progress
- `bun run build` → `ui/dist`: PHP 8.3 wasm (`@php-wasm/web`, asyncify build, ~18 MB) runs in a Web Worker,
  killed after 8s; a service worker precaches everything (~20 MB) on first visit, so later visits work with no network.
- Fibers work offline thanks to a patched PHP-wasm build in `vendor/php-wasm` (see its README).
- Progress = SQLite (`@sqlite.org/sqlite-wasm`, kvvfs → localStorage): tables `progress(lesson_id, done_at, code, attempts)`
  and `kv`. 100% client-side; "Export .sqlite" downloads it, "Import" merges one back (earliest pass, newest code, summed attempts). Old localStorage progress is migrated once.
The server executes arbitrary PHP, so it binds to localhost; the docker run maps 127.0.0.1 only.

## CLI (optional)
    bun play | bun play 1 | bun play check 1 | bun play solution 1 | bun play selftest

Add lessons in `src/lessons.ts`.

## Deploy (Openship)
    openship deploy --folder --name php-playwrite --watch
`openship.json` sets framework=docker, port 3000, domain `phpplaywrite.op.dev.kahuna.adetify.com`, 1 CPU / 512 MB.
PHP never runs on a host php: in the image it runs with `PHP_SANDBOX=1` (no ini, exec/socket/curl/env functions
disabled, open_basedir = per-run temp dir, no URL fopen, 64M, ulimits, 6s SIGKILL, max 4 concurrent);
locally it runs in a throwaway `--network=none --read-only --cap-drop=ALL` container.

## CI/CD (GitHub Actions → Zot → Openship)
`.github/workflows/build-and-push.yml`:
1. **test** (every push/PR to `main`): typecheck + `bun run selftest` (all reference solutions run in `php:8.3-cli`).
2. **publish** (push to `main` only, GitHub environment `production`): builds the Dockerfile and pushes
   `<zot>/php-playwrite:<sha>` and `:latest`, then optionally pings an Openship webhook.

Environment `production` secrets (set them under Settings → Environments → production):

| Secret | Value |
|---|---|
| `ZOT_URL` | Zot registry URL, e.g. `https://zot.example.com` |
| `ZOT_API_KEY` | base64 of `username:apikey` (`printf 'user:key' \| base64`) |
| `OPENSHIP_WEBHOOK_URL` | Openship incoming deploy webhook URL (`openship webhook create -p <project> file.json`, `actionType: deploy`) |
| `OPENSHIP_WEBHOOK_TOKEN` | that webhook's secret, sent as `Authorization: Bearer` (rotate with `openship webhook rotate --yes -p <project> <id>`) |

While `ZOT_URL`/`ZOT_API_KEY` are empty, publish skips with a warning instead of failing.
Branch protection: signed commits only, no force-push, and `.github/workflows/**` can only be changed by repo admins.
