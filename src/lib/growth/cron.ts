/**
 * The two scheduled jobs (vercel.json → /api/cron/daily, /api/cron/weekly). Vercel calls them with
 * `Authorization: Bearer $CRON_SECRET`; anything else gets 401. Each step runs on its own, so one
 * failing step does not stop the others; the run is logged to admin_events. Server only.
 */
import { createHash, timingSafeEqual } from "node:crypto";
import { NEWS_PATH, allArticles, articlePath, isLive, uaeToday } from "@/content/articles";
import { cleanOrphanUploads } from "@/lib/admin/data";
import { pingIndexNow } from "@/lib/indexnow";
import { reportRecipients, sendEmail } from "@/lib/notify/email";
import { SupabaseError, db } from "@/lib/supabase/rest";
import { gscConfigured } from "./google";
import { reportEmail, routineEmail } from "./emails";
import { buildRoutine } from "./plan";
import { loadReport } from "./report";
import { addDays, pruneSnapshots, pullSearchConsole, snapshotRows, snapshotRuns } from "./snapshot";

/** Constant-time check of the Authorization header. No secret (or a short one) → nothing is authorised. */
export function cronAuthorized(header: string | null, secret = process.env.CRON_SECRET): boolean {
  if (!secret || secret.length < 16 || !header) return false;
  const a = createHash("sha256").update(header).digest();
  const b = createHash("sha256").update(`Bearer ${secret}`).digest();
  return timingSafeEqual(a, b);
}

type Step = { ok: boolean; skipped?: string; error?: string; [k: string]: unknown };

async function step(fn: () => Promise<Record<string, unknown> | string>): Promise<Step> {
  try {
    const r = await fn();
    return typeof r === "string" ? { ok: true, skipped: r } : { ok: true, ...r };
  } catch (e) {
    const error = e instanceof Error ? e.message.slice(0, 300) : String(e);
    console.error("[cron] step failed:", error);
    return { ok: false, error };
  }
}

async function log(action: string, meta: object) {
  try {
    await db.insert("admin_events", { action, actor: "cron", target: null, ip_hash: null, meta });
  } catch {
    /* logging must not fail the run */
  }
}

/** Articles whose date is today or yesterday (UAE): announced once they are live (yesterday covers a missed run). */
export function goingLive(now = new Date()) {
  const today = uaeToday(now);
  const yesterday = addDays(today, -1);
  return allArticles.filter((a) => isLive(a, now) && (a.published === today || a.published === yesterday));
}

export async function runDaily(now = new Date()) {
  const steps = {
    searchConsole: await step(async () => (gscConfigured() ? await pullSearchConsole(now) : "GSC_* not set")),
    prune: await step(() => pruneSnapshots(now)),
    uploads: await step(() => cleanOrphanUploads(now)),
    indexNow: await step(async () => {
      const live = goingLive(now);
      if (!live.length) return "no article went live";
      const paths = [...live.map((a) => articlePath(a.slug)), NEWS_PATH, "/"];
      return { paths, pinged: await pingIndexNow(paths) };
    }),
  };
  await log("cron_daily", steps);
  return steps;
}

/**
 * Claims (kind, period_end) in report_log before sending, so two overlapping runs send once.
 * If sending fails the claim is released and the next run tries again.
 */
async function sendOnce(kind: "weekly" | "report", period: { start: string; end: string }, build: () => Promise<{ subject: string; html: string }>) {
  try {
    await db.insert("report_log", { kind, period_start: period.start, period_end: period.end });
  } catch (e) {
    if (e instanceof SupabaseError && e.status === 409) return "already sent for this period";
    throw e;
  }
  try {
    const mail = await build();
    const sent = await sendEmail({ to: reportRecipients(), ...mail });
    await db.update("report_log", `kind=eq.${kind}&period_end=eq.${period.end}`, { meta: { subject: mail.subject, delivery: sent } });
    return { subject: mail.subject, delivery: sent };
  } catch (e) {
    await db.remove("report_log", `kind=eq.${kind}&period_end=eq.${period.end}`).catch(() => {});
    throw e;
  }
}

/** Days since the last biweekly report, or null if none was ever sent. */
async function daysSinceReport(now: Date): Promise<number | null> {
  const [last] = await db.select<{ sent_at: string }>("report_log", "select=sent_at&kind=eq.report&order=sent_at.desc&limit=1");
  return last ? (now.getTime() - new Date(last.sent_at).getTime()) / 864e5 : null;
}

export const REPORT_EVERY_DAYS = 14;

export async function runWeekly(now = new Date()) {
  const today = uaeToday(now);
  const steps = {
    routine: await step(() =>
      sendOnce("weekly", { start: today, end: today }, async () => {
        const runs = await snapshotRuns();
        const latest = runs[0]?.taken_on;
        const rows = latest ? await snapshotRows(latest) : [];
        const oldest = runs.at(-1)?.taken_on;
        const weeksOfData = oldest ? (Date.parse(today) - Date.parse(oldest)) / (7 * 864e5) : 0;
        const dbDrafts = await db.select<{ title_en: string }>("articles", "select=title_en&needs_review=is.true&reviewed_at=is.null&published=is.false&limit=50");
        return routineEmail(
          buildRoutine({ now, rows, snapshotDate: latest, weeksOfData, dbAwaitingReview: dbDrafts.map((d) => `${d.title_en} (admin article)`) }),
        );
      }),
    ),
    report: await step(async () => {
      const since = await daysSinceReport(now);
      // 13, not 14: the cron's start time drifts by minutes between runs.
      if (since !== null && since < REPORT_EVERY_DAYS - 1) return `last report ${Math.floor(since)} days ago`;
      return sendOnce("report", { start: addDays(today, -(REPORT_EVERY_DAYS - 1)), end: today }, async () => reportEmail(await loadReport(REPORT_EVERY_DAYS, now)));
    }),
  };
  await log("cron_weekly", steps);
  return steps;
}
