import type { Metadata } from "next";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { snapshotDates, snapshotRows } from "@/lib/admin/content";
import { flash } from "@/lib/admin/flash";
import { gaps, quickWins, topQueries, totals, type SeoRow } from "@/lib/admin/gsc";
import { Card, Field, Flash, NotConfigured, PageHeader, Stat, Submit, input } from "@/components/admin/ui";
import { SeoTable } from "@/components/admin/SeoTable";
import { importSnapshot } from "./actions";

export const metadata: Metadata = { title: "SEO" };

export default async function SeoPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const sp = await searchParams;
  const [latest, previous] = await snapshotDates();
  const [rows, prevRows] = await Promise.all([latest ? snapshotRows(latest) : [], previous ? snapshotRows(previous) : []]);
  const prev = previous ? new Map<string, SeoRow>(prevRows.map((r) => [`${r.query}\u0000${r.page}`, r])) : undefined;
  const t = totals(rows);

  return (
    <>
      <PageHeader
        title="SEO snapshot"
        sub={
          latest
            ? `Google Search Console, snapshot of ${latest}${previous ? ` (changes vs ${previous})` : ""}.`
            : "No snapshot yet. Import a Search Console export below (the daily automatic pull comes in phase 7)."
        }
      />
      <Flash ok={flash(sp.ok)} err={sp.err === "file" ? "That file is not a Search Console Queries export (Top queries, Clicks, Impressions, CTR, Position)." : flash(sp.err)} />
      {latest && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Stat label="Queries" value={t.queries} />
          <Stat label="Clicks" value={t.clicks} />
          <Stat label="Impressions" value={t.impressions} />
          <Stat label="CTR" value={`${(t.ctr * 100).toFixed(1)}%`} />
          <Stat label="Avg. position" value={t.position} hint="weighted by impressions" />
        </div>
      )}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Quick wins: positions 4–15">
          <p className="mb-3 text-xs text-muted">Already ranking near the top. Improve the matching page (title, intro, FAQ, internal links) before writing anything new.</p>
          <SeoTable rows={quickWins(rows)} prev={prev} />
        </Card>
        <Card title="Gaps: demand beyond position 15">
          <p className="mb-3 text-xs text-muted">Searches we appear for but barely rank. Candidates for a new page or article in the content calendar.</p>
          <SeoTable rows={gaps(rows)} prev={prev} />
        </Card>
        <Card title="Top 40 queries by clicks" className="xl:col-span-2">
          <SeoTable rows={topQueries(rows)} prev={prev} />
        </Card>
        <Card title="Import a Search Console export">
          <form action={importSnapshot} className="space-y-3">
            <p className="text-xs text-muted">
              Search Console → Performance → Search results → last 28 days → Export → CSV. Upload <strong>Queries.csv</strong> from the download. Re-importing a date replaces it.
            </p>
            <Field label="Snapshot date">
              <input type="date" name="date" required defaultValue={new Date().toISOString().slice(0, 10)} className={input} />
            </Field>
            <input type="file" name="file" required accept=".csv,text/csv" className="block w-full text-sm" />
            <Submit>Import</Submit>
          </form>
        </Card>
      </div>
    </>
  );
}
