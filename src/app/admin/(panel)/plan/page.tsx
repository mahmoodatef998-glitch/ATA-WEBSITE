import type { Metadata } from "next";
import Link from "next/link";
import { db, supabaseConfigured } from "@/lib/supabase/rest";
import { buildRoutine, type PlanStatus } from "@/lib/growth/plan";
import { snapshotRows, snapshotRuns } from "@/lib/growth/snapshot";
import { Badge, Card, PageHeader, Stat, Table, td, type Tone } from "@/components/admin/ui";
import { SeoTable } from "@/components/admin/SeoTable";

export const metadata: Metadata = { title: "Content plan" };

const TONE: Record<PlanStatus, Tone> = { live: "green", scheduled: "blue", "awaiting review": "amber", todo: "neutral" };

async function searchData() {
  if (!supabaseConfigured()) return { rows: [], latest: undefined, weeks: 0, drafts: [] as string[] };
  const runs = await snapshotRuns();
  const latest = runs[0]?.taken_on;
  const oldest = runs.at(-1)?.taken_on;
  const [rows, drafts] = await Promise.all([
    latest ? snapshotRows(latest) : Promise.resolve([]),
    db.select<{ title_en: string }>("articles", "select=title_en&needs_review=is.true&reviewed_at=is.null&published=is.false&limit=50"),
  ]);
  const weeks = latest && oldest ? (Date.parse(latest) - Date.parse(oldest)) / (7 * 864e5) : 0;
  return { rows, latest, weeks, drafts: drafts.map((d) => `${d.title_en} (admin article)`) };
}

export default async function PlanPage() {
  const now = new Date();
  const d = await searchData();
  const r = buildRoutine({ now, rows: d.rows, snapshotDate: d.latest, weeksOfData: d.weeks, dbAwaitingReview: d.drafts });
  const live = r.plan.filter((p) => p.status === "live").length;

  return (
    <>
      <PageHeader
        title="Content plan"
        sub={
          <>
            One EN + AR article a week (docs/content-calendar.md). Written articles go live on their date without a deploy; the daily job then pings IndexNow. Every Monday the
            routine below is emailed. {d.latest ? `Ideas use the Search Console snapshot of ${d.latest}.` : "Ideas appear once a Search Console snapshot exists."}
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Live" value={live} />
        <Stat label="Scheduled" value={r.upcoming.length} hint={r.upcoming[0] ? `next: ${r.upcoming[0].date}` : "none"} />
        <Stat label="⚠️ Awaiting review" value={r.awaitingReview.length} />
        <Stat label="Gaps (no matching page)" value={r.gaps.length} hint="impressions ≥ 20" />
      </div>

      {r.runwayEnds && (
        <p role="status" className="mt-6 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">
          Nothing is scheduled after {r.weekEnd}. {r.next[0] ? `Write #${r.next[0].item.n} next: ${r.next[0].item.topic}.` : "Add topics to the calendar."}
        </p>
      )}

      <div className="mt-6">
        <Card title="Calendar">
          <Table head={["#", "Topic", "Status", "Date", "Search demand", "Supports"]}>
            {r.plan.map((p) => (
              <tr key={p.item.n}>
                <td className={`${td} tabular-nums`}>{p.item.n}</td>
                <td className={td}>
                  {p.path && p.status === "live" ? (
                    <Link href={`/en${p.path}`} className="text-primary hover:underline" prefetch={false}>
                      {p.item.topic}
                    </Link>
                  ) : (
                    p.item.topic
                  )}
                  {p.item.note && <span className="block text-xs text-muted">{p.item.note}</span>}
                </td>
                <td className={td}>
                  <Badge tone={TONE[p.status]}>{p.status}</Badge>
                  {p.status === "todo" && p.item.review && <span className="block text-xs text-muted">owner review</span>}
                </td>
                <td className={`${td} tabular-nums`}>{p.date ?? "—"}</td>
                <td className={`${td} tabular-nums`}>{p.demand ? `${p.demand.impressions} impr. · ${p.demand.queries} q.` : "—"}</td>
                <td className={`${td} text-xs text-muted`}>{p.item.links.join(", ")}</td>
              </tr>
            ))}
          </Table>
          <p className="mt-3 text-xs text-muted">
            Search demand = impressions of queries in the latest snapshot that this topic would answer. After four weeks of data, todo topics are written in order of demand.
          </p>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Write next">
          <ol className="list-decimal space-y-2 ps-5 text-sm">
            {r.next.map((n) => (
              <li key={n.item.n}>
                #{n.item.n} {n.item.topic}
                {n.demand && <span className="text-muted"> · {n.demand.impressions} impressions</span>}
              </li>
            ))}
          </ol>
          {r.awaitingReview.length > 0 && (
            <>
              <h3 className="mt-5 text-sm font-bold text-heading">⚠️ Waiting for the owner&apos;s review</h3>
              <ul className="mt-2 list-disc space-y-1 ps-5 text-sm">
                {r.awaitingReview.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </>
          )}
        </Card>
        <Card title="Gaps: searches with no matching page">
          <p className="mb-3 text-xs text-muted">No live page, scheduled article or calendar topic covers these words. Candidates for a new article or a new section on the closest page.</p>
          <Table head={["Query", "Impressions", "Position", "Closest page"]} empty={!r.gaps.length}>
            {r.gaps.map((g) => (
              <tr key={g.query}>
                <td className={td}>{g.query}</td>
                <td className={`${td} tabular-nums`}>{g.impressions}</td>
                <td className={`${td} tabular-nums`}>{g.position.toFixed(1)}</td>
                <td className={`${td} text-xs`}>{g.match ? `${g.match.page.path} (${Math.round(g.match.score * 100)}%)` : "none"}</td>
              </tr>
            ))}
          </Table>
        </Card>
        <Card title="Quick wins: positions 4–15" className="xl:col-span-2">
          <p className="mb-3 text-xs text-muted">Improve the ranking page first: title and intro that answer the query, a matching FAQ, and links from related pages.</p>
          <SeoTable rows={r.quickWins} />
        </Card>
      </div>
    </>
  );
}
