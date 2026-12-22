// Client-only progress store: SQLite (wasm) persisted to localStorage via the kvvfs VFS.
// No worker, no server, ~0.9 MB wasm. Data lives under localStorage keys "kvvfs-local-*".
import sqlite3InitModule from "@sqlite.org/sqlite-wasm";

export type Progress = Awaited<ReturnType<typeof openProgress>>;

export async function openProgress() {
  const sqlite3 = await sqlite3InitModule({ locateFile: () => "/dist/sqlite3.wasm", print: () => {}, printErr: () => {} } as any);
  const db = new sqlite3.oo1.JsStorageDb("local");
  db.exec(`
    CREATE TABLE IF NOT EXISTS progress (
      lesson_id  INTEGER PRIMARY KEY,
      done_at    INTEGER,           -- unix ms when first passed, NULL = not done
      code       TEXT,              -- last edited code
      attempts   INTEGER NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT);`);

  const one = (sql: string, bind: any[] = []) => db.selectValue(sql, bind);
  const kvGet = <T>(k: string, d: T): T => { const v = one("SELECT value FROM kv WHERE key=?", [k]); return v == null ? d : JSON.parse(String(v)); };
  const kvSet = (k: string, v: unknown) => db.exec({ sql: "INSERT INTO kv VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", bind: [k, JSON.stringify(v)] });
  const upsert = (id: number, set: string, bind: any[]) => {
    db.exec({ sql: "INSERT INTO progress (lesson_id, updated_at) VALUES (?, ?) ON CONFLICT(lesson_id) DO NOTHING", bind: [id, Date.now()] });
    db.exec({ sql: `UPDATE progress SET ${set}, updated_at=? WHERE lesson_id=?`, bind: [...bind, Date.now(), id] });
  };

  // One-time import of the old plain-localStorage progress.
  if (!kvGet("migrated", false)) {
    const old = (k: string) => { try { return JSON.parse(localStorage.getItem(k) ?? "null"); } catch { return null; } };
    db.transaction(() => {
      for (const id of old("done") ?? []) upsert(id, "done_at=COALESCE(done_at, ?)", [Date.now()]);
      for (const k of Object.keys(localStorage)) {
        const m = k.match(/^code:(\d+)$/);
        if (m) upsert(+m[1], "code=?", [old(k)]);
      }
      if (old("cur") != null) kvSet("cur", old("cur"));
      kvSet("migrated", true);
    });
    ["done", "cur", ...Object.keys(localStorage).filter((k) => k.startsWith("code:"))].forEach((k) => localStorage.removeItem(k));
  }

  return {
    done: (): number[] => db.selectValues("SELECT lesson_id FROM progress WHERE done_at IS NOT NULL") as number[],
    markDone: (id: number) => upsert(id, "done_at=COALESCE(done_at, ?)", [Date.now()]),
    attempt: (id: number) => upsert(id, "attempts=attempts+1", []),
    code: (id: number): string | null => (one("SELECT code FROM progress WHERE lesson_id=?", [id]) as string) ?? null,
    saveCode: (id: number, code: string) => upsert(id, "code=?", [code]),
    get: kvGet,
    set: kvSet,
    reset: () => db.exec("DELETE FROM progress; DELETE FROM kv WHERE key<>'migrated';"),
    /** Merge an exported .sqlite file: keeps the earliest done_at, the newest code, summed attempts. */
    importDb: (bytes: Uint8Array) => {
      const src = new sqlite3.oo1.DB();
      try {
        const p = sqlite3.wasm.allocFromTypedArray(bytes);
        const rc = sqlite3.capi.sqlite3_deserialize(src.pointer!, "main", p, bytes.length, bytes.length,
          sqlite3.capi.SQLITE_DESERIALIZE_FREEONCLOSE | sqlite3.capi.SQLITE_DESERIALIZE_RESIZEABLE);
        if (rc) throw new Error("not a SQLite file");
        if (!src.selectValue("SELECT 1 FROM sqlite_master WHERE type='table' AND name='progress'")) throw new Error("no progress table in this file");
        const rows = src.selectObjects("SELECT lesson_id, done_at, code, attempts, updated_at FROM progress") as any[];
        const kv = src.selectArrays("SELECT key, value FROM kv WHERE key IN ('cur','engine')") as [string, string][];
        db.transaction(() => {
          for (const r of rows) db.exec({
            sql: `INSERT INTO progress (lesson_id, done_at, code, attempts, updated_at) VALUES (?,?,?,?,?)
                  ON CONFLICT(lesson_id) DO UPDATE SET
                    done_at = CASE WHEN done_at IS NULL THEN excluded.done_at WHEN excluded.done_at IS NULL THEN done_at ELSE MIN(done_at, excluded.done_at) END,
                    code = CASE WHEN excluded.updated_at > updated_at THEN excluded.code ELSE code END,
                    attempts = attempts + excluded.attempts,
                    updated_at = MAX(updated_at, excluded.updated_at)`,
            bind: [r.lesson_id, r.done_at, r.code, r.attempts ?? 0, r.updated_at ?? Date.now()],
          });
          for (const [k, v] of kv) db.exec({ sql: "INSERT INTO kv VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", bind: [k, v] });
        });
        return rows.length;
      } finally { src.close(); }
    },
    exportDb: () => sqlite3.capi.sqlite3_js_db_export(db.pointer!),
  };
}
