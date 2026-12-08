"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/supabase/rest";
import { logEvent, requireAdmin } from "@/lib/admin/auth";
import { LEAD_STATUSES } from "@/lib/admin/data";
import { eq } from "@/lib/admin/query";

const schema = z.object({
  id: z.uuid(),
  status: z.enum(LEAD_STATUSES),
  assignee: z.string().trim().max(80),
  notes: z.string().trim().max(5000),
});

export async function updateLead(form: FormData) {
  const s = await requireAdmin();
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect(`/admin/leads?err=invalid`);
  const { id, status, assignee, notes } = parsed.data;
  try {
    await db.update("leads", eq("id", id), { status, assignee: assignee || null, notes: notes || null, updated_at: new Date().toISOString() });
  } catch {
    redirect(`/admin/leads/${id}?err=db`);
  }
  await logEvent("lead_update", { actor: s.u, target: id, meta: { status } });
  redirect(`/admin/leads/${id}?ok=saved`);
}
