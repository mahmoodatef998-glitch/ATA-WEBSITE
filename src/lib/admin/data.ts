/** Admin reads for leads, clicks and security. Server only (service-role REST client). */
import { db, storage } from "@/lib/supabase/rest";
import { BUCKET } from "@/lib/leads/store";
import { eq, inList, qs, searchOr } from "./query";
import type { ClickLite, LeadLite } from "./report";

export const LEAD_STATUSES = ["new", "contacted", "quoted", "won", "lost", "spam"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export const STATUS_TONE = { new: "blue", contacted: "amber", quoted: "violet", won: "green", lost: "neutral", spam: "red" } as const;

export type LeadRow = LeadLite & {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string;
  country: string | null;
  city: string | null;
  message: string | null;
  payload: Record<string, unknown>;
  assignee: string | null;
  notes: string | null;
  updated_at: string;
};
export type LeadFile = { id: string; lead_id: string; created_at: string; path: string; original_name: string; mime: string; size: number; sha256: string };

export const PER_PAGE = 25;
const enc = encodeURIComponent;
const dayAfter = (d: string) => new Date(new Date(`${d}T00:00:00+04:00`).getTime() + 864e5).toISOString();
const isDate = (d: unknown): d is string => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d);

export type LeadFilters = { status?: string; type?: string; q?: string; from?: string; to?: string; page: number };

export async function listLeads(f: LeadFilters) {
  return db.selectWithCount<LeadRow>(
    "leads",
    qs(
      "select=id,created_at,name,company,email,phone,city,form_type,status,locale,source_page,assignee,utm,referrer",
      f.status && (LEAD_STATUSES as readonly string[]).includes(f.status) && eq("status", f.status),
      f.type && /^[a-z_]{2,20}$/.test(f.type) && eq("form_type", f.type),
      searchOr(["name", "company", "email", "phone", "message", "city"], f.q),
      isDate(f.from) && `created_at=gte.${enc(new Date(`${f.from}T00:00:00+04:00`).toISOString())}`,
      isDate(f.to) && `created_at=lt.${enc(dayAfter(f.to))}`,
      "order=created_at.desc",
      `limit=${PER_PAGE}`,
      `offset=${(f.page - 1) * PER_PAGE}`,
    ),
  );
}

export async function statusCounts(): Promise<Record<string, number>> {
  const rows = await db.select<{ status: string }>("leads", "select=status&limit=50000");
  const out: Record<string, number> = {};
  for (const r of rows) out[r.status] = (out[r.status] ?? 0) + 1;
  return out;
}

export async function getLead(id: string) {
  const [lead] = await db.select<LeadRow>("leads", qs(eq("id", id), "select=*"));
  if (!lead) return null;
  const files = await db.select<LeadFile>("lead_files", qs(eq("lead_id", id), "order=created_at.asc"));
  return { lead, files };
}

export async function getLeadFile(leadId: string, fileId: string) {
  const [file] = await db.select<LeadFile>("lead_files", qs(eq("id", fileId), eq("lead_id", leadId), "limit=1"));
  return file ?? null;
}

/** Leads since a date, light columns only (dashboard, report). */
export async function leadsSince(iso: string) {
  return db.select<LeadLite & { id: string; name: string; company: string | null }>(
    "leads",
    qs("select=id,created_at,name,company,status,form_type,locale,source_page,utm,referrer", `created_at=gte.${enc(iso)}`, "order=created_at.desc", "limit=20000"),
  );
}

export async function clicksSince(iso: string) {
  const q = qs("select=created_at,page,label,locale,utm", `created_at=gte.${enc(iso)}`, "order=created_at.desc", "limit=20000");
  const [whatsapp, call] = await Promise.all([
    db.select<ClickLite & { utm: Record<string, string> | null }>("whatsapp_clicks", q),
    db.select<ClickLite & { utm: Record<string, string> | null }>("call_clicks", q),
  ]);
  return { whatsapp, call };
}

// ------------------------------------------------------------------ security
export type BlockRow = { id: number; created_at: string; ip_hash: string; reason: string | null; expires_at: string | null };
export type EventRow = { id: number; created_at: string; actor: string | null; action: string; target: string | null; ip_hash: string | null; meta: Record<string, unknown> | null };

export async function activeBlocks() {
  return db.select<BlockRow>(
    "blocked_ips",
    qs(`or=${enc(`(expires_at.is.null,expires_at.gt.${new Date().toISOString()})`)}`, "order=created_at.desc", "limit=500"),
  );
}

export async function recentEvents(limit = 100) {
  return db.select<EventRow>("admin_events", qs("order=created_at.desc", `limit=${limit}`));
}

/**
 * Deletes uploads under pending/<date>/ that never became part of a lead (the visitor
 * uploaded and then left). Only folders older than two days are touched.
 */
export async function cleanOrphanUploads(now = new Date()): Promise<{ checked: number; removed: number }> {
  const cutoff = new Date(now.getTime() - 2 * 864e5).toISOString().slice(0, 10);
  const folders = (await storageFolders("pending/")).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d < cutoff);
  let checked = 0;
  let removed = 0;
  for (const folder of folders) {
    const files = (await storage.list(BUCKET, `pending/${folder}/`)).map((f) => `pending/${folder}/${f.name}`);
    checked += files.length;
    for (let i = 0; i < files.length; i += 100) {
      const batch = files.slice(i, i + 100);
      const kept = new Set((await db.select<{ path: string }>("lead_files", qs("select=path", inList("path", batch)))).map((r) => r.path));
      const orphans = batch.filter((p) => !kept.has(p));
      await storage.remove(BUCKET, orphans);
      removed += orphans.length;
    }
  }
  return { checked, removed };
}

async function storageFolders(prefix: string): Promise<string[]> {
  return (await storage.listEntries(BUCKET, prefix)).filter((i) => i.id === null).map((i) => i.name);
}
