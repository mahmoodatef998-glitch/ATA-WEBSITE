import { after, NextResponse, type NextRequest } from "next/server";
import { leadSchema, MIN_FILL_MS } from "@/lib/forms/schema";
import { clientIp, hashIp } from "@/lib/security/hash";
import { hit } from "@/lib/security/rate-limit";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { FileRejected, leadRef, saveLead, verifyFiles } from "@/lib/leads/store";
import { sendLeadEmail } from "@/lib/notify/email";
import { parseUtmCookie } from "@/lib/utm";

export const runtime = "nodejs";
export const maxDuration = 60;

const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  const ipHash = await hashIp(ip);
  if (!(await hit(ipHash, "lead"))) return json({ error: "rate" }, 429);

  const parsed = leadSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid", fields: parsed.error.issues.map((i) => i.path.join(".")) }, 400);
  const lead = parsed.data;

  // Bots: filled the honeypot or submitted faster than a human can. Pretend success, store nothing.
  if (lead.website || lead.elapsedMs < MIN_FILL_MS) return json({ ok: true, ref: leadRef(crypto.randomUUID()) });

  if (!(await verifyTurnstile(lead.turnstileToken, ip))) return json({ error: "challenge" }, 403);

  try {
    const files = lead.files.length ? await verifyFiles(lead.files) : [];
    const utm = parseUtmCookie(req.cookies.get("ata_utm")?.value);
    const { id } = await saveLead(lead, { ipHash, utm, referrer: req.headers.get("referer") }, files);
    const ref = leadRef(id);
    after(() => sendLeadEmail({ ...lead, id, ref, utm }).catch((e) => console.error("[lead] email error", e)));
    return json({ ok: true, ref });
  } catch (e) {
    if (e instanceof FileRejected) return json({ error: "file", name: e.message }, 400);
    console.error("[lead] failed", e);
    return json({ error: "server" }, 500);
  }
}
