import type { Metadata } from "next";
import Link from "next/link";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { LEAD_STATUSES, PER_PAGE, STATUS_TONE, listLeads, statusCounts, type LeadStatus } from "@/lib/admin/data";
import { FORM_TYPES } from "@/lib/forms/patterns";
import { pageParam } from "@/lib/admin/query";
import { leadSource } from "@/lib/admin/report";
import { leadRef } from "@/lib/leads/store";
import { Badge, NotConfigured, PageHeader, Pager, Table, button, hrefWith, input, td, when } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Leads" };

type SP = { status?: string; type?: string; q?: string; from?: string; to?: string; page?: string };

export default async function LeadsPage({ searchParams }: { searchParams: Promise<SP> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const sp = await searchParams;
  const page = pageParam(sp.page);
  const [{ rows, total }, counts] = await Promise.all([listLeads({ ...sp, page }), statusCounts()]);
  const all = Object.values(counts).reduce((a, b) => a + b, 0);
  const base = { type: sp.type, q: sp.q, from: sp.from, to: sp.to };

  return (
    <>
      <PageHeader title="Leads" sub="Pipeline: new → contacted → quoted → won / lost. Mark junk as spam." />

      <nav aria-label="Status" className="mb-4 flex flex-wrap gap-2 text-sm">
        {[["", "All", all] as const, ...LEAD_STATUSES.map((s) => [s, s, counts[s] ?? 0] as const)].map(([value, text, n]) => (
          <Link
            key={text}
            href={hrefWith("/admin/leads", { ...base, status: value })}
            aria-current={(sp.status ?? "") === value ? "page" : undefined}
            className={cn("rounded-full border px-3 py-1 capitalize", (sp.status ?? "") === value ? "border-brand-500 bg-brand-100 text-brand-900" : "border-border bg-elevated")}
          >
            {text} <span className="tabular-nums text-muted">{n}</span>
          </Link>
        ))}
      </nav>

      <form className="mb-4 grid gap-3 rounded-xl border border-border bg-elevated p-4 sm:grid-cols-2 lg:grid-cols-5" action="/admin/leads">
        {sp.status && <input type="hidden" name="status" value={sp.status} />}
        <input className={input} name="q" defaultValue={sp.q} placeholder="Search name, company, email, phone, message" aria-label="Search" />
        <select className={input} name="type" defaultValue={sp.type ?? ""} aria-label="Form">
          <option value="">All forms</option>
          {FORM_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <input className={input} type="date" name="from" defaultValue={sp.from} aria-label="From date" />
        <input className={input} type="date" name="to" defaultValue={sp.to} aria-label="To date" />
        <div className="flex gap-2">
          <button className={button()} type="submit">
            Filter
          </button>
          <Link className={button("secondary")} href="/admin/leads">
            Reset
          </Link>
        </div>
      </form>

      <Table head={["Received", "Ref", "Name / company", "Contact", "Form", "Source", "Status", "Assignee"]} empty={!rows.length}>
        {rows.map((l) => (
          <tr key={l.id} className="hover:bg-surface">
            <td className={cn(td, "whitespace-nowrap")}>{when(l.created_at)}</td>
            <td className={td}>
              <Link className="whitespace-nowrap font-mono text-primary hover:underline" href={`/admin/leads/${l.id}`}>
                {leadRef(l.id)}
              </Link>
            </td>
            <td className={td}>
              <span className="font-medium">{l.name}</span>
              {l.company && <span className="block text-xs text-muted">{l.company}</span>}
            </td>
            <td className={td}>
              <span className="block">{l.email}</span>
              <span className="block text-xs text-muted" dir="ltr">
                {l.phone}
              </span>
            </td>
            <td className={td}>
              {l.form_type}
              <span className="block text-xs text-muted">
                {l.locale.toUpperCase()} · {l.source_page}
              </span>
            </td>
            <td className={td}>{leadSource(l.utm, l.referrer)}</td>
            <td className={td}>
              <Badge tone={STATUS_TONE[l.status as LeadStatus] ?? "neutral"}>{l.status}</Badge>
            </td>
            <td className={td}>{l.assignee ?? "—"}</td>
          </tr>
        ))}
      </Table>
      <Pager page={page} total={total} perPage={PER_PAGE} href={(p) => hrefWith("/admin/leads", { ...base, status: sp.status, page: p })} />
    </>
  );
}
