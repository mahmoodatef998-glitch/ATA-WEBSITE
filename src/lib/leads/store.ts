import { db, storage, supabaseConfigured } from "@/lib/supabase/rest";
import { bytesMatch, extOf, MAX_FILE_BYTES, sha256Hex, type FileKind } from "@/lib/security/upload-sniff";
import type { LeadInput } from "@/lib/forms/schema";

export const BUCKET = "lead-files";

const KIND_BY_EXT: Record<string, FileKind> = { pdf: "pdf", xlsx: "xlsx", docx: "docx", png: "png", jpg: "jpeg", jpeg: "jpeg", webp: "webp", dwg: "dwg" };
const MIME: Record<FileKind, string> = {
  pdf: "application/pdf",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  png: "image/png",
  jpeg: "image/jpeg",
  webp: "image/webp",
  dwg: "image/vnd.dwg",
};

export class FileRejected extends Error {}

/** Downloads each uploaded file, checks size + magic bytes and hashes it. Rejected files are deleted. */
export async function verifyFiles(files: LeadInput["files"]) {
  const verified: { path: string; name: string; mime: string; size: number; sha256: string }[] = [];
  for (const f of files) {
    const kind = KIND_BY_EXT[extOf(f.path)];
    const { bytes } = await storage.download(BUCKET, f.path);
    if (!kind || bytes.length === 0 || bytes.length > MAX_FILE_BYTES || !bytesMatch(kind, bytes)) {
      await storage.remove(BUCKET, [f.path]);
      throw new FileRejected(f.name);
    }
    verified.push({ path: f.path, name: f.name, mime: MIME[kind], size: bytes.length, sha256: await sha256Hex(bytes) });
  }
  return verified;
}

export async function saveLead(
  lead: LeadInput,
  meta: { ipHash: string; utm: Record<string, string> | null; referrer: string | null },
  files: Awaited<ReturnType<typeof verifyFiles>>,
): Promise<{ id: string }> {
  if (!supabaseConfigured()) {
    if (process.env.NODE_ENV === "production") throw new Error("Lead storage not configured");
    const id = crypto.randomUUID();
    console.info("[lead] (dev, not stored)", id, lead.formType, lead.email);
    return { id };
  }
  const [row] = await db.insert<{ id: string }>(
    "leads",
    {
      locale: lead.locale,
      source_page: lead.sourcePage,
      form_type: lead.formType,
      name: lead.name,
      company: lead.company || null,
      email: lead.email,
      phone: lead.phone,
      country: lead.country || null,
      city: lead.city || null,
      message: lead.message || null,
      payload: lead.payload,
      utm: meta.utm,
      referrer: meta.referrer,
      ip_hash: meta.ipHash,
    },
    true,
  );
  if (files.length) {
    await db.insert(
      "lead_files",
      files.map((f) => ({ lead_id: row.id, path: f.path, original_name: f.name, mime: f.mime, size: f.size, sha256: f.sha256 })),
    );
  }
  return row;
}

export const leadRef = (id: string) => `ATA-${id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
