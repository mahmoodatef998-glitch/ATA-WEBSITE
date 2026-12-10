import { NextResponse, type NextRequest } from "next/server";
import { currentAdmin, logEvent } from "@/lib/admin/auth";
import { adminCountryAllowed } from "@/lib/admin/session";
import { getLeadFile } from "@/lib/admin/data";
import { isUuid } from "@/lib/admin/query";
import { BUCKET } from "@/lib/leads/store";
import { storage, supabaseConfigured } from "@/lib/supabase/rest";

export const dynamic = "force-dynamic";

const notFound = () => new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });

/** Logs the download, then redirects to a 10-minute signed URL that saves under the original name. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string; fileId: string }> }) {
  if (!adminCountryAllowed(req.headers) || !supabaseConfigured()) return notFound();
  const session = await currentAdmin();
  if (!session) return NextResponse.redirect(new URL("/admin/login", req.url), 303);
  const { id, fileId } = await params;
  if (!isUuid(id) || !isUuid(fileId)) return notFound();
  const file = await getLeadFile(id, fileId);
  if (!file) return notFound();
  const url = await storage.createSignedUrl(BUCKET, file.path, 600, file.original_name);
  await logEvent("file_view", { actor: session.u, target: file.id, meta: { lead: id, name: file.original_name } });
  return NextResponse.redirect(url, { status: 302, headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
}
