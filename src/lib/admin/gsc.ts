/** Search Console snapshot: CSV import (Performance → Queries export) and the admin views. Pure functions. */

export type SeoRow = { query: string; page: string; clicks: number; impressions: number; ctr: number; position: number };

const num = (v: string) => {
  const n = Number(v.replace(/[%,\s]/g, ""));
  return Number.isFinite(n) ? n : NaN;
};

/**
 * Accepts the GSC "Queries" export (Top queries, Clicks, Impressions, CTR, Position),
 * optionally with a page column. CTR may be "3.2%" or 0.032.
 */
export function parseGscCsv(table: string[][]): { rows: SeoRow[]; skipped: number; error?: string } {
  const [header, ...data] = table;
  const h = (header ?? []).map((c) => c.toLowerCase().trim());
  const col = (...names: string[]) => h.findIndex((c) => names.includes(c));
  const qi = col("top queries", "query", "queries", "search query");
  const pi = col("top pages", "page", "pages", "landing page");
  const ci = col("clicks");
  const ii = col("impressions");
  const ri = col("ctr");
  const posi = col("position", "average position", "avg. position");
  if (qi < 0 || ci < 0 || ii < 0 || posi < 0) {
    return { rows: [], skipped: 0, error: "Expected columns: Top queries, Clicks, Impressions, CTR, Position." };
  }
  const rows: SeoRow[] = [];
  let skipped = 0;
  for (const r of data) {
    const query = (r[qi] ?? "").trim().slice(0, 300);
    const clicks = num(r[ci] ?? "");
    const impressions = num(r[ii] ?? "");
    const position = num(r[posi] ?? "");
    const rawCtr = ri >= 0 ? (r[ri] ?? "") : "";
    let ctr = rawCtr.includes("%") ? num(rawCtr) / 100 : num(rawCtr);
    if (!Number.isFinite(ctr)) ctr = impressions > 0 ? clicks / impressions : 0;
    if (!query || ![clicks, impressions, position].every(Number.isFinite)) {
      skipped++;
      continue;
    }
    rows.push({
      query,
      page: pi >= 0 ? (r[pi] ?? "").trim().slice(0, 500) : "",
      clicks: Math.round(clicks),
      impressions: Math.round(impressions),
      ctr: Math.round(ctr * 10_000) / 10_000,
      position: Math.round(position * 100) / 100,
    });
  }
  return { rows, skipped };
}

export const topQueries = (rows: SeoRow[], n = 40) =>
  [...rows].sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions).slice(0, n);

/** Positions 4–15 with real impressions: small improvements move them onto page 1 / top 3. */
export const quickWins = (rows: SeoRow[], minImpressions = 10, n = 30) =>
  rows
    .filter((r) => r.position >= 4 && r.position <= 15 && r.impressions >= minImpressions)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, n);

/** Demand we barely rank for (position > 15): candidates for a new page or article. */
export const gaps = (rows: SeoRow[], minImpressions = 20, n = 30) =>
  rows
    .filter((r) => r.position > 15 && r.impressions >= minImpressions)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, n);

export function totals(rows: SeoRow[]) {
  const clicks = rows.reduce((s, r) => s + r.clicks, 0);
  const impressions = rows.reduce((s, r) => s + r.impressions, 0);
  const weightedPos = impressions ? rows.reduce((s, r) => s + r.position * r.impressions, 0) / impressions : 0;
  return { queries: rows.length, clicks, impressions, ctr: impressions ? clicks / impressions : 0, position: Math.round(weightedPos * 10) / 10 };
}

/** One row per query: clicks and impressions summed over its pages, position impression-weighted, page = its top page. */
export function byQuery(rows: SeoRow[]): SeoRow[] {
  const m = new Map<string, { row: SeoRow; top: SeoRow; posSum: number; weight: number }>();
  for (const r of rows) {
    const w = Math.max(1, r.impressions);
    const e = m.get(r.query);
    if (!e) {
      m.set(r.query, { row: { ...r }, top: r, posSum: r.position * w, weight: w });
      continue;
    }
    e.row.clicks += r.clicks;
    e.row.impressions += r.impressions;
    e.posSum += r.position * w;
    e.weight += w;
    if (r.clicks > e.top.clicks || (r.clicks === e.top.clicks && r.impressions > e.top.impressions)) e.top = r;
  }
  return [...m.values()].map(({ row, top, posSum, weight }) => ({
    ...row,
    page: top.page,
    ctr: row.impressions ? Math.round((row.clicks / row.impressions) * 10_000) / 10_000 : 0,
    position: Math.round((posSum / weight) * 100) / 100,
  }));
}
