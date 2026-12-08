"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db, supabaseConfigured, SupabaseError } from "@/lib/supabase/rest";
import { logEvent, requireAdmin } from "@/lib/admin/auth";
import { parseCsv } from "@/lib/admin/csv";
import { parseDate, parsePriceRows } from "@/lib/admin/price-import";
import { eq, isUuid } from "@/lib/admin/query";
import { readXlsx, XlsxError } from "@/lib/admin/xlsx";

export type ImportState = {
  done?: boolean;
  dryRun?: boolean;
  file?: string;
  valid?: number;
  written?: number;
  errors?: { row: number; message: string }[];
  errorCount?: number;
  error?: string;
};

const MAX_BYTES = 4 * 1024 * 1024;

export async function importPrices(_prev: ImportState, form: FormData): Promise<ImportState> {
  const s = await requireAdmin();
  if (!supabaseConfigured()) return { error: "Supabase is not configured on this server." };
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a .csv or .xlsx file." };
  if (file.size > MAX_BYTES) return { error: "The file is larger than 4 MB. Split it into smaller files." };
  const name = file.name.toLowerCase();
  const dryRun = form.get("dry_run") === "on";

  let table: string[][];
  try {
    if (name.endsWith(".csv")) table = parseCsv(new TextDecoder("utf-8").decode(await file.arrayBuffer()));
    else if (name.endsWith(".xlsx")) table = readXlsx(new Uint8Array(await file.arrayBuffer()));
    else return { error: "Only .csv and .xlsx files are accepted (save .xls files as .xlsx first)." };
  } catch (e) {
    return { error: e instanceof XlsxError ? e.message : "The file could not be read." };
  }

  const { items, errors, missing } = parsePriceRows(table);
  if (missing.length) return { error: `Missing column(s): ${missing.join(", ")}. The first row must be the header (e.g. SKU, Brand, Description, Unit, Cost, Price, Currency, Valid until).` };

  let written = 0;
  if (!dryRun && items.length) {
    const now = new Date().toISOString();
    try {
      for (let i = 0; i < items.length; i += 500) {
        const chunk = items.slice(i, i + 500).map((it) => ({ ...it, updated_at: now }));
        await db.upsert("price_list_items", chunk, "sku");
        written += chunk.length;
      }
    } catch {
      return { error: `The database stopped the import after ${written} rows. Nothing after that row was saved; fix the file and import again.` };
    }
    await logEvent("price_import", { actor: s.u, meta: { file: file.name.slice(0, 120), rows: written, errors: errors.length } });
  }
  return { done: true, dryRun, file: file.name, valid: items.length, written, errors: errors.slice(0, 50), errorCount: errors.length };
}

const num = z.union([z.literal("").transform(() => null), z.coerce.number().min(0).max(1e10)]);
const itemSchema = z.object({
  sku: z.string().trim().min(1).max(120),
  brand: z.string().trim().max(80),
  description: z.string().trim().min(1).max(500),
  unit: z.string().trim().max(20),
  cost: num,
  price: num,
  currency: z.string().trim().toUpperCase().regex(/^[A-Z]{3}$/),
  valid_until: z.string().trim().max(10),
  notes: z.string().trim().max(500),
});

export async function savePrice(form: FormData) {
  const s = await requireAdmin();
  const id = String(form.get("id") ?? "");
  const back = isUuid(id) ? `/admin/prices/${id}` : "/admin/prices/new";
  const parsed = itemSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect(`${back}?err=invalid`);
  const d = parsed.data;
  const valid = parseDate(d.valid_until);
  if (valid === undefined) redirect(`${back}?err=invalid`);
  const row = { ...d, brand: d.brand || null, unit: d.unit || null, notes: d.notes || null, valid_until: valid, updated_at: new Date().toISOString() };
  let target = id;
  try {
    if (isUuid(id)) await db.update("price_list_items", eq("id", id), row);
    else target = (await db.insert<{ id: string }>("price_list_items", row, true))[0].id;
  } catch (e) {
    if (e instanceof SupabaseError && (e.status === 409 || e.message.includes("23505"))) redirect(`${back}?err=slug`);
    throw e;
  }
  await logEvent(isUuid(id) ? "price_update" : "price_create", { actor: s.u, target });
  redirect(`/admin/prices/${target}?ok=saved`);
}

export async function deletePrice(form: FormData) {
  const s = await requireAdmin();
  const id = String(form.get("id") ?? "");
  if (!isUuid(id)) redirect("/admin/prices?err=invalid");
  await db.remove("price_list_items", eq("id", id));
  await logEvent("price_delete", { actor: s.u, target: id });
  redirect("/admin/prices?ok=deleted");
}
