/**
 * The growth report (admin /admin/report and the biweekly email): search totals, top-40 queries
 * with their change, leads by source / form / page, WhatsApp and call clicks. `assembleReport` is
 * pure (unit-tested); `loadReport` reads Supabase. Server only.
 */
import { byQuery, quickWins, type SeoRow } from "@/lib/admin/gsc";
import { countBy, leadSource, type ClickLite, type LeadLite } from "@/lib/admin/report";
import { clicksSince, leadsSince } from "@/lib/admin/data";
import { uaeToday } from "@/content/articles";
import type { DailyRow } from "./google";
import { findIdeas, sitePages, type Idea } from "./plan";
import { addDays, compareDate, dailyRows, snapshotRows, snapshotRuns } from "./snapshot";

export type Totals = { clicks: number; impressions: number; ctr: number; position: number; days: number };

export function sumDaily(rows: DailyRow[]): Totals {
  const clicks = rows.reduce((s, r) => s + r.clicks, 0);
  const impressions = rows.reduce((s, r) => s + r.impressions, 0);
  const pos = impressions ? rows.reduce((s, r) => s + r.position * r.impressions, 0) / impressions : 0;
  return { clicks, impressions, ctr: impressions ? clicks / impressions : 0, position: Math.round(pos * 10) / 10, days: rows.length };
}

/** `days`-day window ending on `end` (inclusive) and the same length before it. */
export function windows(end: string, days: number) {
  const start = addDays(end, -(days - 1));
  const prevEnd = addDays(start, -1);
  return { current: { start, end }, previous: { start: addDays(prevEnd, -(days - 1)), end: prevEnd } };
}

/** Site totals for the last `days` days of Search Console data (it lags), vs the `days` before. */
export function searchSummary(daily: DailyRow[], days: number) {
  if (!daily.length) return null;
  const end = daily.reduce((m, d) => (d.day > m ? d.day : m), daily[0].day);
  const w = windows(end, days);
  const inside = (r: { start: string; end: string }) => daily.filter((d) => d.day >= r.start && d.day <= r.end);
  return { ...w, now: sumDaily(inside(w.current)), before: sumDaily(inside(w.previous)) };
}

export type QueryChange = SeoRow & { before?: { clicks: number; impressions: number; position: number } };

/** Top `n` queries by clicks (then impressions), each with its numbers in the older snapshot. */
export function topQueriesWithChange(latest: SeoRow[], older: SeoRow[] | null, n = 40): QueryChange[] {
  const prev = older ? new Map(byQuery(older).map((r) => [r.query, r])) : null;
  return byQuery(latest)
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions || a.position - b.position)
    .slice(0, n)
    .map((r) => {
      const p = prev?.get(r.query);
      return p ? { ...r, before: { clicks: p.clicks, impressions: p.impressions, position: p.position } } : r;
    });
}

/** Rows of the last `days` days and of the `days` before, by created_at. */
export function splitPeriods<T extends { created_at: string }>(rows: T[], days: number, now = new Date()) {
  const cut = now.getTime() - days * 864e5;
  const cut2 = now.getTime() - 2 * days * 864e5;
  const t = (r: T) => new Date(r.created_at).getTime();
  return { now: rows.filter((r) => t(r) >= cut && t(r) <= now.getTime()), before: rows.filter((r) => t(r) >= cut2 && t(r) < cut) };
}

export type ReportInput = {
  days: number;
  now: Date;
  daily: DailyRow[];
  latest?: { date: string; rows: SeoRow[] };
  older?: { date: string; rows: SeoRow[] };
  leads: LeadLite[];
  whatsapp: ClickLite[];
  call: ClickLite[];
  ideas?: { gaps: Idea[]; planned: Idea[] };
};

export type Report = ReturnType<typeof assembleReport>;

export function assembleReport(i: ReportInput) {
  const leads = splitPeriods(i.leads, i.days, i.now);
  const wa = splitPeriods(i.whatsapp, i.days, i.now);
  const call = splitPeriods(i.call, i.days, i.now);
  return {
    days: i.days,
    period: { start: uaeToday(new Date(i.now.getTime() - (i.days - 1) * 864e5)), end: uaeToday(i.now) },
    search: searchSummary(i.daily, i.days),
    snapshot: i.latest
      ? {
          date: i.latest.date,
          compareDate: i.older?.date,
          top: topQueriesWithChange(i.latest.rows, i.older?.rows ?? null, 40),
          quickWins: quickWins(i.latest.rows, 20, 10),
          gaps: (i.ideas?.gaps ?? []).slice(0, 10),
        }
      : null,
    leads: {
      now: leads.now.length,
      before: leads.before.length,
      won: leads.now.filter((r) => r.status === "won").length,
      bySource: countBy(leads.now, (r) => leadSource(r.utm, r.referrer)),
      byForm: countBy(leads.now, (r) => r.form_type),
      byPage: countBy(leads.now, (r) => `${r.locale} ${r.source_page}`).slice(0, 10),
      byLanguage: countBy(leads.now, (r) => (r.locale === "ar" ? "Arabic" : "English")),
      byStatus: countBy(leads.now, (r) => r.status),
    },
    clicks: {
      whatsapp: { now: wa.now.length, before: wa.before.length },
      call: { now: call.now.length, before: call.before.length },
      byPage: countBy([...wa.now, ...call.now], (r) => `${r.locale ?? "?"} ${r.page}`).slice(0, 10),
    },
  };
}

export async function loadReport(days: number, now = new Date()): Promise<Report> {
  const since = new Date(now.getTime() - 2 * days * 864e5).toISOString();
  const [leads, clicks, runs, daily] = await Promise.all([
    leadsSince(since),
    clicksSince(since),
    snapshotRuns(),
    dailyRows(addDays(uaeToday(now), -(2 * days + 10))),
  ]);
  const dates = runs.map((r) => r.taken_on);
  const latestDate = dates[0];
  const olderDate = latestDate ? compareDate(dates, latestDate, days) : undefined;
  const [latestRows, olderRows] = await Promise.all([
    latestDate ? snapshotRows(latestDate) : Promise.resolve([]),
    olderDate ? snapshotRows(olderDate) : Promise.resolve(null),
  ]);
  return assembleReport({
    days,
    now,
    daily,
    latest: latestDate ? { date: latestDate, rows: latestRows } : undefined,
    older: olderDate && olderRows ? { date: olderDate, rows: olderRows } : undefined,
    leads,
    whatsapp: clicks.whatsapp,
    call: clicks.call,
    ideas: latestRows.length ? findIdeas(latestRows, sitePages(now)) : undefined,
  });
}
