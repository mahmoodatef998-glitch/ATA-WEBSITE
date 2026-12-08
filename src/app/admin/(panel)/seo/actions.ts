"use server";

import { redirect } from "next/navigation";
import { db, supabaseConfigured } from "@/lib/supabase/rest";
import { logEvent, requireAdmin } from "@/lib/admin/auth";
import { parseCsv } from "@/lib/admin/csv";
import { parseGscCsv } from "@/lib/admin/gsc";
import { eq } from "@/lib/admin/query";

/** Replaces the snapshot for one date with a Search Console "Queries" CSV export. */
export async function importSnapshot(form: FormData) {
  const s = await requireAdmin();
  if (!supabaseConfigured()) redirect("/admin/seo?err=config");
  const date = String(form.get("date") ?? "");
  const file = form.get("file");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !(file instanceof File) || file.size === 0 || file.size > 4 * 1024 * 1024) redirect("/admin/seo?err=invalid");
  const { rows, error } = parseGscCsv(parseCsv(new TextDecoder("utf-8").decode(await file.arrayBuffer())));
  if (error || !rows.length) redirect("/admin/seo?err=file");
  // GSC exports can repeat a query (e.g. per page); keep one row per (query, page).
  const unique = [...new Map(rows.map((r) => [`${r.query}\u0000${r.page}`, r])).values()];
  await db.remove("seo_snapshots", eq("taken_on", date));
  for (let i = 0; i < unique.length; i += 1000) {
    await db.insert("seo_snapshots", unique.slice(i, i + 1000).map((r) => ({ ...r, taken_on: date })));
  }
  await logEvent("seo_import", { actor: s.u, target: date, meta: { rows: unique.length } });
  redirect("/admin/seo?ok=imported");
}
