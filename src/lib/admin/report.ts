/** Lead and click aggregation for the dashboard and the weekly report. Pure functions. */

export type LeadLite = {
  created_at: string;
  status: string;
  form_type: string;
  locale: string;
  source_page: string;
  utm: Record<string, string> | null;
  referrer: string | null;
};
export type ClickLite = { created_at: string; page: string; label: string | null; locale: string | null };

/** Where a lead came from: paid click ids first, then utm_source, then the referrer's host, else "direct". */
export function leadSource(utm: Record<string, string> | null, referrer: string | null): string {
  if (utm?.gclid) return "google ads";
  if (utm?.fbclid) return "meta ads";
  if (utm?.utm_source) return [utm.utm_source, utm.utm_medium].filter(Boolean).join(" / ").toLowerCase().slice(0, 60);
  const ref = utm?.referrer || referrer;
  if (ref) {
    try {
      const host = new URL(ref).hostname.replace(/^www\./, "");
      if (/(^|\.)google\./.test(host)) return "google organic";
      if (/(^|\.)bing\.com$/.test(host)) return "bing organic";
      return host;
    } catch {
      /* not a URL */
    }
  }
  return "direct";
}

export function countBy<T>(items: T[], key: (t: T) => string): [string, number][] {
  const m = new Map<string, number>();
  for (const i of items) m.set(key(i), (m.get(key(i)) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** UAE calendar day (UTC+4) of an ISO timestamp. */
export const uaeDay = (iso: string) => new Date(new Date(iso).getTime() + 4 * 36e5).toISOString().slice(0, 10);

/** Counts per day for the last `days` days (oldest first), zero-filled. */
export function perDay(isoDates: string[], days: number, now = new Date()): { day: string; n: number }[] {
  const counts = new Map<string, number>();
  for (const d of isoDates) counts.set(uaeDay(d), (counts.get(uaeDay(d)) ?? 0) + 1);
  const out: { day: string; n: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const day = uaeDay(new Date(now.getTime() - i * 864e5).toISOString());
    out.push({ day, n: counts.get(day) ?? 0 });
  }
  return out;
}

export function splitWeeks<T extends { created_at: string }>(rows: T[], now = new Date()) {
  const weekAgo = now.getTime() - 7 * 864e5;
  const twoWeeksAgo = now.getTime() - 14 * 864e5;
  const t = (r: T) => new Date(r.created_at).getTime();
  return {
    current: rows.filter((r) => t(r) >= weekAgo),
    previous: rows.filter((r) => t(r) >= twoWeeksAgo && t(r) < weekAgo),
  };
}

/** "+3 (+50%)" style change label. */
export function change(current: number, previous: number): string {
  const d = current - previous;
  const sign = d > 0 ? "+" : "";
  if (previous === 0) return d === 0 ? "no change" : `${sign}${d}`;
  return `${sign}${d} (${sign}${Math.round((d / previous) * 100)}%)`;
}
