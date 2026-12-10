/**
 * Search Console snapshots in Supabase: the daily API pull (cron) and the manual CSV import
 * share storeSnapshot(). Server only.
 */
import { uaeToday } from "@/content/articles";
import type { SeoRow } from "@/lib/admin/gsc";
import { eq, qs } from "@/lib/admin/query";
import { db } from "@/lib/supabase/rest";
import { accessToken, searchAnalytics, toDailyRows, toSnapshotRows, type DailyRow } from "./google";

export const addDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

/** The 28 days a snapshot covers. Final GSC data lags 2–3 days, so the window ends 3 days before `today`. */
export function snapshotWindow(today: string) {
  const end = addDays(today, -3);
  return { start: addDays(end, -27), end };
}

/** Days of snapshots kept; older ones are pruned by the daily cron (seo_daily keeps the long-run totals). */
export const KEEP_DAYS = 90;

/** Replaces the snapshot for `takenOn` (one row per query × page) and records the run. Returns the row count. */
export async function storeSnapshot(
  takenOn: string,
  rows: (SeoRow & { locale?: string | null })[],
  source: "api" | "csv",
  period: { start: string; end: string },
): Promise<number> {
  const unique = [...new Map(rows.map((r) => [`${r.query}\u0000${r.page}`, r])).values()];
  await db.remove("seo_snapshots", eq("taken_on", takenOn));
  for (let i = 0; i < unique.length; i += 1000) {
    await db.insert("seo_snapshots", unique.slice(i, i + 1000).map((r) => ({ ...r, taken_on: takenOn })));
  }
  await db.upsert("seo_runs", [{ taken_on: takenOn, period_start: period.start, period_end: period.end, rows: unique.length, source }], "taken_on");
  return unique.length;
}

/** Daily cron: query × page for the last 28 final days, plus site totals per day for the last 90. */
export async function pullSearchConsole(now = new Date()) {
  const today = uaeToday(now);
  const period = snapshotWindow(today);
  const token = await accessToken();
  const [pairs, days] = await Promise.all([
    searchAnalytics(token, { startDate: period.start, endDate: period.end, dimensions: ["query", "page"] }),
    searchAnalytics(token, { startDate: addDays(today, -91), endDate: addDays(today, -1), dimensions: ["date"] }, 1000),
  ]);
  const rows = await storeSnapshot(today, toSnapshotRows(pairs), "api", period);
  const daily = toDailyRows(days);
  const stamp = now.toISOString();
  for (let i = 0; i < daily.length; i += 500) {
    await db.upsert("seo_daily", daily.slice(i, i + 500).map((d) => ({ ...d, updated_at: stamp })), "day");
  }
  return { takenOn: today, period, rows, days: daily.length };
}

/** Drops snapshots older than KEEP_DAYS. */
export async function pruneSnapshots(now = new Date()) {
  const cutoff = addDays(uaeToday(now), -KEEP_DAYS);
  await db.remove("seo_snapshots", `taken_on=lt.${cutoff}`);
  const runs = await db.remove<{ taken_on: string }>("seo_runs", `taken_on=lt.${cutoff}`, true);
  return { cutoff, removed: runs.length };
}

/* ---------- reads (admin pages, report, routine) ---------- */

export type SnapshotRun = { taken_on: string; period_start: string; period_end: string; rows: number; source: "api" | "csv" };

export const snapshotRuns = () =>
  db.select<SnapshotRun>("seo_runs", "select=taken_on,period_start,period_end,rows,source&order=taken_on.desc&limit=400");

/** All rows of one snapshot, read in pages (PostgREST caps a response at 1000 rows by default). */
export async function snapshotRows(date: string): Promise<SeoRow[]> {
  const out: SeoRow[] = [];
  for (let offset = 0; offset < 100_000; offset += 1000) {
    const page = await db.select<SeoRow>(
      "seo_snapshots",
      qs("select=query,page,clicks,impressions,ctr,position", eq("taken_on", date), "order=id.asc", "limit=1000", `offset=${offset}`),
    );
    out.push(...page.map((r) => ({ ...r, ctr: Number(r.ctr), position: Number(r.position) })));
    if (page.length < 1000) break;
  }
  return out;
}

/**
 * The snapshot to compare `latest` with: the newest one at least `days` older, else the oldest
 * one there is (early on, before enough history exists). Dates are newest first.
 */
export function compareDate(dates: string[], latest: string, days: number): string | undefined {
  const older = dates.filter((d) => d < latest);
  return older.find((d) => d <= addDays(latest, -days)) ?? older.at(-1);
}

export const dailyRows = (since: string) =>
  db
    .select<DailyRow>("seo_daily", qs("select=day,clicks,impressions,ctr,position", `day=gte.${since}`, "order=day.asc", "limit=1000"))
    .then((rows) => rows.map((r) => ({ ...r, ctr: Number(r.ctr), position: Number(r.position) })));
