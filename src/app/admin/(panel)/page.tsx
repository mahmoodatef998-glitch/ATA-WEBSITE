import type { Metadata } from "next";
import Link from "next/link";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { clicksSince, leadsSince, STATUS_TONE, type LeadStatus } from "@/lib/admin/data";
import { change, countBy, leadSource, perDay, splitWeeks } from "@/lib/admin/report";
import { leadRef } from "@/lib/leads/store";
import { Badge, Card, NotConfigured, PageHeader, Stat, Table, td, when } from "@/components/admin/ui";
import { Bars, DayStrip } from "@/components/admin/Bars";

export const metadata: Metadata = { title: "Dashboard" };

export default async function Dashboard() {
  if (!supabaseConfigured()) {
    return (
      <>
        <PageHeader title="Dashboard" />
        <NotConfigured />
      </>
    );
  }
  const since = new Date(Date.now() - 30 * 864e5).toISOString();
  const [leads, clicks] = await Promise.all([leadsSince(since), clicksSince(since)]);
  const lw = splitWeeks(leads);
  const ww = splitWeeks(clicks.whatsapp);
  const cw = splitWeeks(clicks.call);
  const open = leads.filter((l) => l.status === "new").length;

  return (
    <>
      <PageHeader title="Dashboard" sub="Last 30 days. Times are UAE time." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="New leads to answer" value={open} href="/admin/leads?status=new" />
        <Stat label="Leads, last 7 days" value={lw.current.length} hint={`vs previous 7: ${change(lw.current.length, lw.previous.length)}`} href="/admin/leads" />
        <Stat label="WhatsApp clicks, 7 days" value={ww.current.length} hint={`vs previous 7: ${change(ww.current.length, ww.previous.length)}`} href="/admin/clicks" />
        <Stat label="Call clicks, 7 days" value={cw.current.length} hint={`vs previous 7: ${change(cw.current.length, cw.previous.length)}`} href="/admin/clicks" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Leads per day (14 days)" className="lg:col-span-2">
          <DayStrip label="Leads per day" days={perDay(leads.map((l) => l.created_at), 14)} />
        </Card>
        <Card title="Lead sources (30 days)">
          <Bars rows={countBy(leads, (l) => leadSource(l.utm, l.referrer)).slice(0, 8)} />
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Latest leads" actions={<Link className="text-sm font-semibold text-primary hover:underline" href="/admin/leads">All leads</Link>}>
          <Table head={["Received", "Ref", "Name", "Form", "Status"]} empty={!leads.length}>
            {leads.slice(0, 10).map((l) => (
              <tr key={l.id}>
                <td className={td}>{when(l.created_at)}</td>
                <td className={td}>
                  <Link className="whitespace-nowrap font-mono text-primary hover:underline" href={`/admin/leads/${l.id}`}>
                    {leadRef(l.id)}
                  </Link>
                </td>
                <td className={td}>
                  {l.name}
                  {l.company && <span className="text-muted"> · {l.company}</span>}
                </td>
                <td className={td}>{l.form_type}</td>
                <td className={td}>
                  <Badge tone={STATUS_TONE[l.status as LeadStatus] ?? "neutral"}>{l.status}</Badge>
                </td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </>
  );
}
