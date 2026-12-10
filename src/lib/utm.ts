const ALLOWED = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "landing", "referrer", "ts"];

/** Parses the first-visit attribution cookie set by <Tracker>. Unknown keys are dropped. */
export function parseUtmCookie(raw: string | undefined): Record<string, string> | null {
  if (!raw) return null;
  try {
    const obj = JSON.parse(decodeURIComponent(raw)) as Record<string, unknown>;
    const out: Record<string, string> = {};
    for (const k of ALLOWED) if (typeof obj[k] === "string") out[k] = (obj[k] as string).slice(0, 200);
    return Object.keys(out).length ? out : null;
  } catch {
    return null;
  }
}
