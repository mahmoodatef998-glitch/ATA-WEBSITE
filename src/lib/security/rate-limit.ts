import { db, supabaseConfigured } from "@/lib/supabase/rest";

export type Limit = { perMinute: number; perDay: number };

export const LIMITS = {
  lead: { perMinute: 5, perDay: 30 },
  upload: { perMinute: 15, perDay: 60 },
  track: { perMinute: 30, perDay: 500 },
  probe: { perMinute: 3, perDay: 3 }, // 3 probe hits → ban
  adminLogin: { perMinute: 4, perDay: 4 }, // counts failures only: the 5th failed login in 24 h → ban
} satisfies Record<string, Limit>;

// In-memory fallback (dev / Supabase not configured). Per instance only.
const mem = new Map<string, number[]>();

function memHit(key: string, limit: Limit): boolean {
  const now = Date.now();
  const hits = (mem.get(key) ?? []).filter((t) => now - t < 864e5);
  hits.push(now);
  mem.set(key, hits);
  const lastMinute = hits.filter((t) => now - t < 60_000).length;
  return lastMinute <= limit.perMinute && hits.length <= limit.perDay;
}

/** Records a hit and returns true while the caller is within its limits. */
export async function hit(ipHash: string, route: keyof typeof LIMITS): Promise<boolean> {
  const limit = LIMITS[route];
  if (!supabaseConfigured()) return memHit(`${route}:${ipHash}`, limit);
  try {
    return await db.rpc<boolean>("rate_limit_hit", {
      p_ip_hash: ipHash,
      p_route: route,
      p_per_minute: limit.perMinute,
      p_per_day: limit.perDay,
    });
  } catch {
    return memHit(`${route}:${ipHash}`, limit);
  }
}
