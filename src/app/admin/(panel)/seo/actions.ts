"use server";

import { redirect } from "next/navigation";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { logEvent, requireAdmin } from "@/lib/admin/auth";
import { parseCsv } from "@/lib/admin/csv";
import { parseGscCsv } from "@/lib/admin/gsc";
import { localeOf, pagePath } from "@/lib/growth/google";
import { addDays, storeSnapshot } from "@/lib/growth/snapshot";

/** Replaces the snapshot for one date with a Search Console "Queries" CSV export. */
export async function importSnapshot(form: FormData) {
  const s = await requireAdmin();
  if (!supabaseConfigured()) redirect("/admin/seo?err=config");
  const date = String(form.get("date") ?? "");
  const file = form.get("file");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !(file instanceof File) || file.size === 0 || file.size > 4 * 1024 * 1024) redirect("/admin/seo?err=invalid");
  const { rows, error } = parseGscCsv(parseCsv(new TextDecoder("utf-8").decode(await file.arrayBuffer())));
  if (error || !rows.length) redirect("/admin/seo?err=file");
  // The export covers "last 28 days" up to the snapshot date; re-importing a date replaces it.
  const paths = rows.map((r) => ({ ...r, page: pagePath(r.page), locale: localeOf(pagePath(r.page)) }));
  const stored = await storeSnapshot(date, paths, "csv", { start: addDays(date, -27), end: date });
  await logEvent("seo_import", { actor: s.u, target: date, meta: { rows: stored } });
  redirect("/admin/seo?ok=imported");
}
