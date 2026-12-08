import type { Metadata } from "next";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { clicksSince, leadsSince } from "@/lib/admin/data";
import { snapshotDates, snapshotRows } from "@/lib/admin/content";
import { quickWins, totals } from "@/lib/admin/gsc";
import { change, countBy, leadSource, splitWeeks } from "@/lib/admin/report";
import { Card, NotConfigured, PageHeader, Stat, day } from "@/components/admin/ui";
import { Bars } from "@/components/admin/Bars";
import { SeoTable } from "@/components/admin/SeoTable";

export const metadata: Metadata = { title: "Weekly report" };

export default async function ReportPage() {
  if (!supabaseConfigured()) return <NotConfigured />;
  const now = new Date();
  const since = new Date(now.getTime() - 14 * 864e5).toISOString();
  const [leads, clicks, [latest]] = await Promise.all([leadsSince(since), clicksSince(since), snapshotDates()]);
  const seo = latest ? await snapshotRows(latest) : [];
  const l = splitWeeks(leads, now);
  const w = splitWeeks(clicks.whatsapp, now);
  const c = splitWeeks(clicks.call, now);
  const won = (rows: typeof leads) => rows.filter((r) => r.status === "won").length;
  const t = totals(seo);

  return (
    <>
      <PageHeader
        title="Weekly report"
        sub={`${day(new Date(now.getTime() - 7 * 864e5).toISOString())} – ${day(now.toISOString())}, compared with the 7 days before. Print or save as PDF from the browser (Ctrl/Cmd + P).`}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Leads" value={l.current.length} hint={change(l.current.length, l.previous.length)} />
        <Stat label="WhatsApp clicks" value={w.current.length} hint={change(w.current.length, w.previous.length)} />
        <Stat label="Call clicks" value={c.current.length} hint={change(c.current.length, c.previous.length)} />
        <Stat label="Marked won (this week's leads)" value={won(l.current)} hint={`previous week: ${won(l.previous)}`} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Leads by source">
          <Bars rows={countBy(l.current, (r) => leadSource(r.utm, r.referrer))} empty="No leads this week." />
        </Card>
        <Card title="Leads by form">
          <Bars rows={countBy(l.current, (r) => r.form_type)} empty="No leads this week." />
        </Card>
        <Card title="Leads by language">
          <Bars rows={countBy(l.current, (r) => (r.locale === "ar" ? "Arabic" : "English"))} empty="No leads this week." />
        </Card>
        <Card title="Pages that produced leads">
          <Bars rows={countBy(l.current, (r) => `${r.locale} ${r.source_page}`).slice(0, 10)} empty="No leads this week." />
        </Card>
        <Card title="Pages with WhatsApp / call clicks">
          <Bars rows={countBy([...w.current, ...c.current], (r) => `${r.locale ?? "?"} ${r.page}`).slice(0, 10)} empty="No clicks this week." />
        </Card>
        <Card title="Lead status today (this week's leads)">
          <Bars rows={countBy(l.current, (r) => r.status)} empty="No leads this week." />
        </Card>
      </div>
      <div className="mt-6">
        <Card title={latest ? `Search Console (snapshot ${latest}): ${t.clicks} clicks, ${t.impressions} impressions, avg. position ${t.position}` : "Search Console"}>
          {latest ? <SeoTable rows={quickWins(seo, 10, 10)} /> : <p className="text-sm text-muted">No snapshot yet. Import one on the SEO page.</p>}
        </Card>
      </div>
    </>
  );
}
