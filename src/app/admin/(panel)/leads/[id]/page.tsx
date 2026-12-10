import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { logEvent, requireAdmin } from "@/lib/admin/auth";
import { LEAD_STATUSES, STATUS_TONE, getLead, type LeadStatus } from "@/lib/admin/data";
import { flash } from "@/lib/admin/flash";
import { isUuid } from "@/lib/admin/query";
import { leadSource } from "@/lib/admin/report";
import { leadRef } from "@/lib/leads/store";
import { SITE_URL } from "@/lib/site";
import { Badge, Card, Field, Flash, NotConfigured, PageHeader, Submit, input, when } from "@/components/admin/ui";
import { updateLead } from "../actions";

export const metadata: Metadata = { title: "Lead" };

/** International digits for wa.me: +971…, 00971… or a local 05x… mobile number. */
function waNumber(phone: string) {
  const d = phone.replace(/[^\d]/g, "");
  if (phone.trim().startsWith("+")) return d;
  if (d.startsWith("00")) return d.slice(2);
  if (/^05\d{8}$/.test(d)) return `971${d.slice(1)}`;
  return d;
}

const kb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`);

function Value({ v }: { v: unknown }) {
  if (v === null || v === undefined || v === "") return <span className="text-muted">—</span>;
  if (typeof v === "object") return <pre className="whitespace-pre-wrap break-words font-mono text-xs">{JSON.stringify(v, null, 2)}</pre>;
  return <span className="whitespace-pre-wrap break-words">{String(v)}</span>;
}

function Dl({ rows }: { rows: [string, unknown][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[10rem_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="font-semibold text-muted">{k}</dt>
          <dd>
            <Value v={v} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function LeadPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const data = await getLead(id);
  if (!data) notFound();
  const { lead, files } = data;
  const s = await requireAdmin();
  await logEvent("lead_view", { actor: s.u, target: id });
  const sp = await searchParams;
  const wa = waNumber(lead.phone);

  return (
    <>
      <PageHeader
        title={`${leadRef(lead.id)} · ${lead.name}`}
        sub={
          <>
            Received {when(lead.created_at)} via <strong>{lead.form_type}</strong> on{" "}
            <a className="text-primary hover:underline" href={`${SITE_URL}/${lead.locale}${lead.source_page === "/" ? "" : lead.source_page}`} target="_blank" rel="noreferrer">
              /{lead.locale}
              {lead.source_page}
            </a>{" "}
            · <Badge tone={STATUS_TONE[lead.status as LeadStatus] ?? "neutral"}>{lead.status}</Badge>
          </>
        }
        actions={
          <>
            <a className="rounded-lg border border-border bg-elevated px-3 py-1.5 text-sm font-semibold" href={`mailto:${lead.email}?subject=${encodeURIComponent(`Your enquiry ${leadRef(lead.id)}`)}`}>
              Email
            </a>
            <a className="rounded-lg border border-border bg-elevated px-3 py-1.5 text-sm font-semibold" href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>
              Call
            </a>
            {wa.length >= 8 && (
              <a className="rounded-lg border border-border bg-elevated px-3 py-1.5 text-sm font-semibold" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
            <Link className="rounded-lg px-3 py-1.5 text-sm font-semibold text-primary" href="/admin/leads">
              Back to leads
            </Link>
          </>
        }
      />
      <Flash ok={flash(sp.ok)} err={flash(sp.err)} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card title="Contact">
            <Dl
              rows={[
                ["Name", lead.name],
                ["Company", lead.company],
                ["Email", lead.email],
                ["Phone", lead.phone],
                ["Country / city", [lead.country, lead.city].filter(Boolean).join(" / ")],
                ["Language", lead.locale === "ar" ? "Arabic" : "English"],
                ["Message", lead.message],
              ]}
            />
          </Card>
          <Card title="Form details">
            {Object.keys(lead.payload ?? {}).length ? <Dl rows={Object.entries(lead.payload)} /> : <p className="text-sm text-muted">No extra fields.</p>}
          </Card>
          <Card title={`Files (${files.length})`}>
            {files.length ? (
              <ul className="divide-y divide-border text-sm">
                {files.map((f) => (
                  <li key={f.id} className="flex flex-wrap items-center justify-between gap-3 py-2">
                    <span>
                      <span className="font-medium">{f.original_name}</span>
                      <span className="block text-xs text-muted">
                        {f.mime} · {kb(f.size)} · SHA-256 {f.sha256.slice(0, 12)}…
                      </span>
                    </span>
                    <a className="text-sm font-semibold text-primary hover:underline" href={`/admin/leads/${lead.id}/files/${f.id}`}>
                      Download
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted">No files.</p>
            )}
            <p className="mt-3 text-xs text-muted">Download links are signed for 10 minutes and every download is logged.</p>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Follow-up">
            <form action={updateLead} className="space-y-4">
              <input type="hidden" name="id" value={lead.id} />
              <Field label="Status">
                <select name="status" defaultValue={lead.status} className={input}>
                  {LEAD_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Assignee">
                <input name="assignee" defaultValue={lead.assignee ?? ""} maxLength={80} className={input} />
              </Field>
              <Field label="Internal notes" hint="Not visible to the customer.">
                <textarea name="notes" defaultValue={lead.notes ?? ""} rows={6} maxLength={5000} className={input} />
              </Field>
              <Submit>Save</Submit>
            </form>
            <p className="mt-3 text-xs text-muted">Last change {when(lead.updated_at)}</p>
          </Card>
          <Card title="Attribution">
            <Dl
              rows={[
                ["Source", leadSource(lead.utm, lead.referrer)],
                ["Referrer", lead.referrer],
                ["UTM", lead.utm],
              ]}
            />
          </Card>
        </div>
      </div>
    </>
  );
}
