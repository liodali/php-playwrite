// Per-IP token bucket, in memory (single instance). Defaults: burst 10, refill 20/min.
const BURST = Number(process.env.RATE_BURST ?? 10);
const PER_MIN = Number(process.env.RATE_PER_MIN ?? 20);
const buckets = new Map<string, { tokens: number; at: number }>();

/** Returns 0 if allowed, else seconds to wait. */
export function take(ip: string, now = Date.now()): number {
  const b = buckets.get(ip) ?? { tokens: BURST, at: now };
  b.tokens = Math.min(BURST, b.tokens + ((now - b.at) / 60000) * PER_MIN);
  b.at = now;
  buckets.set(ip, b);
  if (b.tokens >= 1) { b.tokens -= 1; return 0; }
  return Math.ceil(((1 - b.tokens) * 60) / PER_MIN);
}

// Full buckets carry no state: drop them so the map can't grow forever.
setInterval(() => {
  const now = Date.now();
  for (const [ip, b] of buckets) if (b.tokens + ((now - b.at) / 60000) * PER_MIN >= BURST) buckets.delete(ip);
}, 60000).unref();

/** Client IP. The container port is only reachable through the Openship edge, which sets these headers. */
export function clientIp(req: Request, peer?: string): string {
  const real = req.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const xff = req.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
  return xff?.at(-1) ?? peer ?? "unknown"; // last hop = the one our proxy appended
}
