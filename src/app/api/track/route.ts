import { NextResponse, type NextRequest } from "next/server";
import { trackSchema } from "@/lib/forms/schema";
import { clientIp, hashIp } from "@/lib/security/hash";
import { hit } from "@/lib/security/rate-limit";
import { db, supabaseConfigured } from "@/lib/supabase/rest";
import { parseUtmCookie } from "@/lib/utm";

export const runtime = "nodejs";

/** WhatsApp / call click log (sendBeacon). Always 204 so the beacon never retries. */
export async function POST(req: NextRequest) {
  const done = new NextResponse(null, { status: 204 });
  const parsed = trackSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !supabaseConfigured()) return done;
  if (!(await hit(await hashIp(clientIp(req.headers)), "track"))) return done;
  const { type, label, page, locale } = parsed.data;
  await db
    .insert(type === "whatsapp" ? "whatsapp_clicks" : "call_clicks", { page, label, locale, utm: parseUtmCookie(req.cookies.get("ata_utm")?.value) })
    .catch((e) => console.error("[track]", e));
  return done;
}
