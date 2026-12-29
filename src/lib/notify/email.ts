import { DOMAIN, site } from "@/lib/site";
import type { LeadInput } from "@/lib/forms/schema";

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type Email = { to: string[]; subject: string; html: string; text?: string; replyTo?: string };

/**
 * One email through Resend's REST API (RESEND_API_URL overrides the endpoint for tests).
 * Returns "skipped" when RESEND_API_KEY is unset, so local runs never send mail.
 */
export async function sendEmail(e: Email): Promise<"sent" | "skipped"> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return "skipped";
  const res = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEADS_EMAIL_FROM ?? `ATA Website <web@${DOMAIN}>`,
      to: e.to,
      subject: e.subject,
      html: e.html,
      ...(e.text ? { text: e.text } : {}),
      ...(e.replyTo ? { reply_to: e.replyTo } : {}),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`email ${res.status} ${(await res.text().catch(() => "")).slice(0, 300)}`);
  return "sent";
}

/** Where reports and the weekly routine go: REPORT_EMAIL_TO (comma-separated), else the lead inbox. */
export const reportRecipients = () =>
  (process.env.REPORT_EMAIL_TO || process.env.LEADS_EMAIL_TO || site.email.sales)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

/**
 * Lead notification. Files are NOT linked here: signed URLs are
 * issued only inside the admin (10-minute expiry), so the email points to the lead record.
 */
export async function sendLeadEmail(lead: LeadInput & { id: string; ref: string; utm: Record<string, string> | null }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info("[lead] email skipped (RESEND_API_KEY not set)", lead.ref);
    return;
  }
  const admin = `${process.env.ADMIN_BASE_URL ?? ""}/admin/leads/${lead.id}`;
  const rows: [string, string][] = [
    ["Reference", lead.ref],
    ["Form", lead.formType],
    ["Page", lead.sourcePage],
    ["Name", lead.name],
    ["Company", lead.company],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Country / city", [lead.country, lead.city].filter(Boolean).join(" / ")],
    ["Message", lead.message],
    ["Files", lead.files.length ? `${lead.files.length}: ${lead.files.map((f) => f.name).join(", ")}` : "none"],
    ["Source", lead.utm ? Object.entries(lead.utm).map(([k, v]) => `${k}=${v}`).join(" · ") : "direct"],
  ];
  const payload = Object.keys(lead.payload).length ? `<pre style="background:#f6f9fd;padding:12px;border-radius:8px">${esc(JSON.stringify(lead.payload, null, 2))}</pre>` : "";
  const html = `<div style="font-family:system-ui,sans-serif;max-width:640px">
    <h2 style="color:#0B2545">New ${esc(lead.formType)} lead ${esc(lead.ref)}</h2>
    <table cellpadding="6" style="border-collapse:collapse;width:100%">${rows
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="color:#475569;vertical-align:top;white-space:nowrap">${esc(k)}</td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>${payload}
    <p><a href="${esc(admin)}">Open the lead in admin</a> (files are downloadable there).</p></div>`;

  try {
    await sendEmail({
      to: [process.env.LEADS_EMAIL_TO ?? site.email.sales],
      replyTo: lead.email,
      subject: `[${lead.formType.toUpperCase()}] ${lead.ref} · ${lead.name}${lead.company ? ` · ${lead.company}` : ""}`,
      html,
    });
  } catch (e) {
    console.error("[lead] email failed", e instanceof Error ? e.message : e);
  }
}
