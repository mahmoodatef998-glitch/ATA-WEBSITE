import { NextResponse } from "next/server";
import { cronAuthorized, runWeekly } from "@/lib/growth/cron";
import { supabaseConfigured } from "@/lib/supabase/rest";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Vercel Cron (vercel.json). See src/lib/growth/cron.ts. */
export async function GET(req: Request) {
  if (!cronAuthorized(req.headers.get("authorization"))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!supabaseConfigured()) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });
  const steps = await runWeekly();
  const ok = Object.values(steps).every((s) => s.ok);
  return NextResponse.json({ ok, steps }, { status: ok ? 200 : 500, headers: { "Cache-Control": "no-store" } });
}
