import { NextResponse, type NextRequest } from "next/server";
import { currentAdmin, logEvent } from "@/lib/admin/auth";
import { adminCountryAllowed } from "@/lib/admin/session";
import { allPrices } from "@/lib/admin/content";
import { csvCell } from "@/lib/admin/csv";
import { supabaseConfigured } from "@/lib/supabase/rest";

export const dynamic = "force-dynamic";

const COLS = ["sku", "brand", "description", "unit", "cost", "price", "currency", "valid_until", "notes", "updated_at"] as const;

/** CSV backup of the price list, in the same columns the importer reads. */
export async function GET(req: NextRequest) {
  if (!adminCountryAllowed(req.headers) || !supabaseConfigured()) return new NextResponse("Not found", { status: 404 });
  const session = await currentAdmin();
  if (!session) return NextResponse.redirect(new URL("/admin/login", req.url), 303);
  const rows = await allPrices();
  const csv = [COLS.join(","), ...rows.map((r) => COLS.map((c) => csvCell(r[c])).join(","))].join("\r\n");
  await logEvent("price_export", { actor: session.u, meta: { rows: rows.length } });
  return new NextResponse(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ata-price-list-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
