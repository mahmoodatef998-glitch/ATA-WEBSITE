/** Small helpers for building PostgREST query strings safely from admin input. */

const enc = encodeURIComponent;

/** Double-quoted PostgREST value (needed inside or=(...) and in=(...) lists). */
export const pgQuote = (v: string) => `"${v.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

export const eq = (col: string, v: string | number | boolean) => `${col}=eq.${enc(String(v))}`;

/** Free-text search term: wildcards and control characters stripped, length capped. */
export function cleanTerm(term: unknown, max = 80): string {
  return typeof term === "string" ? term.replace(/[*%\\\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";
}

/** `or=(a.ilike."*t*",b.ilike."*t*")`, or "" for an empty term. */
export function searchOr(cols: string[], term: unknown): string {
  const t = cleanTerm(term);
  if (!t) return "";
  return `or=${enc(`(${cols.map((c) => `${c}.ilike.${pgQuote(`*${t}*`)}`).join(",")})`)}`;
}

export const inList = (col: string, values: string[]) => `${col}=in.${enc(`(${values.map(pgQuote).join(",")})`)}`;

export const qs = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join("&");

/** Page number from a search param (1-based, capped). */
export const pageParam = (v: unknown, max = 1000) => Math.min(max, Math.max(1, Number.parseInt(String(v ?? "1"), 10) || 1));

export const isUuid = (v: unknown): v is string =>
  typeof v === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
