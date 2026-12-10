import type { Metadata } from "next";
import Link from "next/link";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { change } from "@/lib/admin/report";
import { loadReport, type QueryChange } from "@/lib/growth/report";
import { Card, NotConfigured, PageHeader, Stat, Table, button, td } from "@/components/admin/ui";
import { Bars } from "@/components/admin/Bars";
import { SeoTable } from "@/components/admin/SeoTable";

export const metadata: Metadata = { title: "Report" };

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

function Move({ before, now }: { before?: number; now: number }) {
  if (before === undefined) return <span className="text-muted">new</span>;
  const d = Math.round((before - now) * 10) / 10;
  if (d === 0) return <>—</>;
  return d > 0 ? <span className="text-green-700 dark:text-green-400">▲ {d}</span> : <span className="text-red-700 dark:text-red-400">▼ {-d}</span>;
}

function TopQueries({ rows }: { rows: QueryChange[] }) {
  return (
    <Table head={["#", "Query", "Clicks", "Impressions", "CTR", "Position", "Move"]} empty={!rows.length}>
      {rows.map((r, i) => (
        <tr key={r.query}>
          <td className={`${td} tabular-nums text-muted`}>{i + 1}</td>
          <td className={td}>
            {r.query}
            {r.page && <span className="block truncate text-xs text-muted">{r.page}</span>}
          </td>
          <td className={`${td} tabular-nums`}>
            {r.clicks}
            {r.before && <span className="block text-xs text-muted">was {r.before.clicks}</span>}
          </td>
          <td className={`${td} tabular-nums`}>{r.impressions}</td>
          <td className={`${td} tabular-nums`}>{pct(r.ctr)}</td>
          <td className={`${td} tabular-nums`}>{r.position.toFixed(1)}</td>
          <td className={`${td} tabular-nums`}>
            <Move before={r.before?.position} now={r.position} />
          </td>
        </tr>
      ))}
    </Table>
  );
}

export default async function ReportPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const days = (await searchParams).days === "7" ? 7 : 14;
  const r = await loadReport(days);
  const s = r.search;

  return (
    <>
      <PageHeader
        title={`Report: last ${days} days`}
        sub={`${r.period.start} – ${r.period.end}, compared with the ${days} days before. The same report is emailed every other Monday. Print or save as PDF with Ctrl/Cmd + P.`}
        actions={
          <>
            <Link href="/admin/report?days=7" className={button(days === 7 ? "primary" : "secondary")}>
              7 days
            </Link>
            <Link href="/admin/report?days=14" className={button(days === 14 ? "primary" : "secondary")}>
              14 days
            </Link>
          </>
        }
      />
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">Search {s ? `(${s.current.start} – ${s.current.end}; Search Console lags 2–3 days)` : ""}</h2>
      {s ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Impressions" value={s.now.impressions} hint={change(s.now.impressions, s.before.impressions)} />
          <Stat label="Clicks" value={s.now.clicks} hint={change(s.now.clicks, s.before.clicks)} />
          <Stat label="CTR" value={pct(s.now.ctr)} hint={`before: ${pct(s.before.ctr)}`} />
          <Stat label="Avg. position" value={s.now.position} hint={`before: ${s.before.position} (lower is better)`} />
        </div>
      ) : (
        <p className="text-sm text-muted">No Search Console data yet. It arrives with the daily pull once GSC_* is set (docs/growth.md).</p>
      )}

      <h2 className="mb-3 mt-8 text-sm font-bold uppercase tracking-wide text-muted">Leads and contact clicks</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Leads" value={r.leads.now} hint={change(r.leads.now, r.leads.before)} />
        <Stat label="WhatsApp clicks" value={r.clicks.whatsapp.now} hint={change(r.clicks.whatsapp.now, r.clicks.whatsapp.before)} />
        <Stat label="Call clicks" value={r.clicks.call.now} hint={change(r.clicks.call.now, r.clicks.call.before)} />
        <Stat label="Marked won (these leads)" value={r.leads.won} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Leads by source">
          <Bars rows={r.leads.bySource} empty="No leads in this period." />
        </Card>
        <Card title="Leads by form">
          <Bars rows={r.leads.byForm} empty="No leads in this period." />
        </Card>
        <Card title="Leads by language">
          <Bars rows={r.leads.byLanguage} empty="No leads in this period." />
        </Card>
        <Card title="Pages that produced leads">
          <Bars rows={r.leads.byPage} empty="No leads in this period." />
        </Card>
        <Card title="Pages with WhatsApp / call clicks">
          <Bars rows={r.clicks.byPage} empty="No clicks in this period." />
        </Card>
        <Card title="Lead status today (these leads)">
          <Bars rows={r.leads.byStatus} empty="No leads in this period." />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card
          title={r.snapshot ? `Top 40 queries (snapshot ${r.snapshot.date}${r.snapshot.compareDate ? ` vs ${r.snapshot.compareDate}` : ""})` : "Top 40 queries"}
          className="xl:col-span-2"
        >
          {r.snapshot ? <TopQueries rows={r.snapshot.top} /> : <p className="text-sm text-muted">No snapshot yet.</p>}
        </Card>
        {r.snapshot && (
          <>
            <Card title="Quick wins: positions 4–15">
              <SeoTable rows={r.snapshot.quickWins} />
            </Card>
            <Card title="Gaps: no matching page" actions={<Link href="/admin/plan" className={button("ghost")}>Content plan →</Link>}>
              <SeoTable rows={r.snapshot.gaps} />
            </Card>
          </>
        )}
      </div>
    </>
  );
}
