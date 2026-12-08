import { db, supabaseConfigured } from "@/lib/supabase/rest";
import { hashIp } from "./hash";

/** Static blocklist for known-bad IPs (add sparingly; the DB list is the main one). */
const STATIC_BLOCKED = new Set<string>([]);

let cache: { at: number; ips: Set<string> } = { at: 0, ips: new Set() };
const TTL_MS = Number(process.env.BLOCKLIST_TTL_MS ?? 60_000);

/** DB blocklist of salted IP hashes (no raw IPs stored), cached per instance for 60 s unless `fresh`. */
async function dbBlocked(fresh = false): Promise<Set<string>> {
  if (!supabaseConfigured()) return cache.ips;
  if (!fresh && Date.now() - cache.at < TTL_MS) return cache.ips;
  try {
    const rows = await db.select<{ ip_hash: string }>(
      "blocked_ips",
      `select=ip_hash&or=(expires_at.is.null,expires_at.gt.${new Date().toISOString()})`,
      AbortSignal.timeout(800),
    );
    cache = { at: Date.now(), ips: new Set(rows.map((r) => r.ip_hash)) };
  } catch {
    cache = { ...cache, at: Date.now() }; // fail open, retry after TTL
  }
  return cache.ips;
}

export async function isBlocked(ip: string, opts: { fresh?: boolean } = {}): Promise<boolean> {
  if (STATIC_BLOCKED.has(ip)) return true;
  const ips = await dbBlocked(opts.fresh);
  return ips.size > 0 && ips.has(await hashIp(ip));
}

export async function blockIp(ip: string, reason: string, days = 7) {
  const ip_hash = await hashIp(ip);
  cache.ips.add(ip_hash);
  if (!supabaseConfigured()) return;
  const expires_at = new Date(Date.now() + days * 864e5).toISOString();
  await db.insert("blocked_ips", { ip_hash, reason, expires_at }).catch(() => {});
}
