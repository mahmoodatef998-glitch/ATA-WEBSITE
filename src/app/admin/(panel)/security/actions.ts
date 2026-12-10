"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db, supabaseConfigured } from "@/lib/supabase/rest";
import { logEvent, requireAdmin } from "@/lib/admin/auth";
import { cleanOrphanUploads } from "@/lib/admin/data";
import { eq } from "@/lib/admin/query";

export async function unblock(form: FormData) {
  const s = await requireAdmin();
  const id = z.coerce.number().int().positive().safeParse(form.get("id"));
  if (!id.success || !supabaseConfigured()) redirect("/admin/security?err=invalid");
  await db.remove("blocked_ips", eq("id", id.data));
  await logEvent("unblock", { actor: s.u, target: String(id.data) });
  redirect("/admin/security?ok=unblocked");
}

export async function cleanUploads() {
  const s = await requireAdmin();
  if (!supabaseConfigured()) redirect("/admin/security?err=config");
  const r = await cleanOrphanUploads();
  await logEvent("cleanup_uploads", { actor: s.u, meta: r });
  redirect("/admin/security?ok=cleaned");
}
