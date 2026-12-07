import { NextResponse, type NextRequest } from "next/server";
import { uploadSignSchema } from "@/lib/forms/schema";
import { kindFromDeclared, extOf, MAX_FILE_BYTES } from "@/lib/security/upload-sniff";
import { clientIp, hashIp } from "@/lib/security/hash";
import { hit } from "@/lib/security/rate-limit";
import { storage, supabaseConfigured } from "@/lib/supabase/rest";
import { BUCKET } from "@/lib/leads/store";

export const runtime = "nodejs";

/** Issues a one-time signed upload URL for a single allowed file. Bytes are verified later, at lead submit. */
export async function POST(req: NextRequest) {
  if (!supabaseConfigured()) return NextResponse.json({ error: "uploads-unavailable" }, { status: 503 });
  if (!(await hit(await hashIp(clientIp(req.headers)), "upload"))) return NextResponse.json({ error: "rate" }, { status: 429 });

  const parsed = uploadSignSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const { name, size, type } = parsed.data;
  if (size > MAX_FILE_BYTES) return NextResponse.json({ error: "size" }, { status: 400 });
  if (!kindFromDeclared(name, type)) return NextResponse.json({ error: "type" }, { status: 400 });

  const path = `pending/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${extOf(name)}`;
  try {
    const url = await storage.createSignedUploadUrl(BUCKET, path);
    return NextResponse.json({ path, url }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[upload] sign failed", e);
    return NextResponse.json({ error: "uploads-unavailable" }, { status: 503 });
  }
}
