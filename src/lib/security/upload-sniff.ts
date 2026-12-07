/**
 * Upload allowlist: extension + declared MIME + magic bytes must all agree.
 * Legacy OLE formats (.xls/.doc) are excluded on purpose (macro risk).
 */
export const MAX_FILE_BYTES = 20 * 1024 * 1024;
export const MAX_FILES = 5;

export type FileKind = "pdf" | "xlsx" | "docx" | "png" | "jpeg" | "webp" | "dwg";

export const ALLOWED: Record<FileKind, { ext: string[]; mime: string[] }> = {
  pdf: { ext: ["pdf"], mime: ["application/pdf"] },
  xlsx: { ext: ["xlsx"], mime: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"] },
  docx: { ext: ["docx"], mime: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"] },
  png: { ext: ["png"], mime: ["image/png"] },
  jpeg: { ext: ["jpg", "jpeg"], mime: ["image/jpeg"] },
  webp: { ext: ["webp"], mime: ["image/webp"] },
  // DWG has no registered MIME; browsers send one of these or an empty string.
  dwg: { ext: ["dwg"], mime: ["image/vnd.dwg", "application/acad", "application/x-acad", "application/autocad_dwg", "image/x-dwg", "application/dwg", "application/octet-stream", ""] },
};

export const ACCEPT_ATTR = ".pdf,.xlsx,.docx,.png,.jpg,.jpeg,.webp,.dwg";

export const extOf = (name: string) => name.toLowerCase().split(".").pop() ?? "";

/** Kind implied by the file name + declared MIME, or null if not allowed. */
export function kindFromDeclared(name: string, mime: string): FileKind | null {
  const ext = extOf(name);
  for (const [kind, rule] of Object.entries(ALLOWED) as [FileKind, (typeof ALLOWED)[FileKind]][]) {
    if (rule.ext.includes(ext) && rule.mime.includes(mime)) return kind;
  }
  return null;
}

const startsWith = (b: Uint8Array, sig: number[], offset = 0) => sig.every((v, i) => b[offset + i] === v);
const ascii = (b: Uint8Array, from: number, to: number) => String.fromCharCode(...b.subarray(from, to));

/** Kind detected from the file's first bytes, or null if unrecognised. */
export function sniff(bytes: Uint8Array): FileKind | "zip" | null {
  if (bytes.length < 12) return null;
  if (ascii(bytes, 0, 5) === "%PDF-") return "pdf";
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "png";
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return "jpeg";
  if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return "webp";
  if (/^AC10(1[2-9]|2[0-9]|3[0-9])$/.test(ascii(bytes, 0, 6))) return "dwg";
  if (startsWith(bytes, [0x50, 0x4b, 0x03, 0x04])) return "zip";
  return null;
}

/** True when the bytes match the declared kind. OOXML (xlsx/docx) must be a zip holding the right part. */
export function bytesMatch(kind: FileKind, bytes: Uint8Array): boolean {
  const detected = sniff(bytes);
  if (kind === "xlsx" || kind === "docx") {
    if (detected !== "zip") return false;
    const head = new TextDecoder("latin1").decode(bytes.subarray(0, Math.min(bytes.length, 64 * 1024)));
    const tail = new TextDecoder("latin1").decode(bytes.subarray(Math.max(0, bytes.length - 64 * 1024)));
    const marker = kind === "xlsx" ? "xl/" : "word/";
    return (head.includes("[Content_Types].xml") || tail.includes("[Content_Types].xml")) && (head.includes(marker) || tail.includes(marker));
  }
  return detected === kind;
}

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
