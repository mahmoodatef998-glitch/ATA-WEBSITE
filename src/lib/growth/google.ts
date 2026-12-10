/**
 * Google Search Console API, read-only, with a service account (no SDK: one signed JWT and two
 * REST calls). The owner adds the service account's email as a user on the Search Console
 * property; see docs/growth.md. Server only.
 */
import { createSign } from "node:crypto";
import type { SeoRow } from "@/lib/admin/gsc";

const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const tokenUrl = () => process.env.GSC_TOKEN_URL || "https://oauth2.googleapis.com/token";
const apiBase = () => process.env.GSC_API_BASE || "https://searchconsole.googleapis.com/webmasters/v3";

export const gscConfigured = () => Boolean(process.env.GSC_CLIENT_EMAIL && process.env.GSC_PRIVATE_KEY && process.env.GSC_PROPERTY);

/** Vercel keeps "\n" literally when the key is pasted from the JSON file; PEM needs real newlines. */
export const pemFromEnv = (v: string) => v.replace(/\\n/g, "\n").trim();

const b64url = (v: Buffer | string) => Buffer.from(v).toString("base64url");

/** RS256 JWT assertion for the OAuth "jwt-bearer" grant, valid for one hour. */
export function serviceAccountJwt(email: string, privateKeyPem: string, now = Date.now(), aud = tokenUrl()): string {
  const iat = Math.floor(now / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({ iss: email, scope: SCOPE, aud, iat, exp: iat + 3600 }));
  const sig = createSign("RSA-SHA256").update(`${head}.${claims}`).sign(privateKeyPem);
  return `${head}.${claims}.${b64url(sig)}`;
}

async function fail(what: string, res: Response): Promise<never> {
  throw new Error(`${what} ${res.status} ${(await res.text().catch(() => "")).slice(0, 300)}`);
}

export async function accessToken(): Promise<string> {
  const assertion = serviceAccountJwt(process.env.GSC_CLIENT_EMAIL!, pemFromEnv(process.env.GSC_PRIVATE_KEY!));
  const res = await fetch(tokenUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) await fail("GSC token", res);
  const { access_token } = (await res.json()) as { access_token?: string };
  if (!access_token) throw new Error("GSC token: no access_token in the response");
  return access_token;
}

export type GscApiRow = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };
export type GscRequest = { startDate: string; endDate: string; dimensions: ("query" | "page" | "date")[] };

/** searchAnalytics.query, following startRow until a short page (or `maxRows`). */
export async function searchAnalytics(token: string, body: GscRequest, maxRows = 50_000, pageSize = 25_000): Promise<GscApiRow[]> {
  const url = `${apiBase()}/sites/${encodeURIComponent(process.env.GSC_PROPERTY!)}/searchAnalytics/query`;
  const out: GscApiRow[] = [];
  for (let startRow = 0; startRow < maxRows; startRow += pageSize) {
    const rowLimit = Math.min(pageSize, maxRows - startRow);
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, type: "web", rowLimit, startRow }),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) await fail("GSC query", res);
    const rows = ((await res.json()) as { rows?: GscApiRow[] }).rows ?? [];
    out.push(...rows);
    if (rows.length < rowLimit) break;
  }
  return out;
}

/** "https://ataswg.com/ar/cables?x=1#faq" → "/ar/cables". Anything unparsable is kept as given. */
export function pagePath(url: string): string {
  if (!url) return "";
  try {
    const p = new URL(url, "https://x.invalid").pathname.replace(/\/+$/, "");
    return p || "/";
  } catch {
    return url.slice(0, 500);
  }
}

export const localeOf = (path: string) => /^\/(en|ar)(\/|$)/.exec(path)?.[1] ?? null;

export type SnapshotRow = SeoRow & { locale: string | null };

/**
 * API rows (keys = [query, page]) → snapshot rows keyed by (query, path). Rows that collapse onto
 * the same path (#fragments, ?params, trailing slash) are merged: clicks and impressions add up,
 * position is impression-weighted.
 */
export function toSnapshotRows(rows: GscApiRow[]): SnapshotRow[] {
  const m = new Map<string, { query: string; page: string; clicks: number; impressions: number; posSum: number }>();
  for (const r of rows) {
    const query = (r.keys?.[0] ?? "").trim().slice(0, 300);
    if (!query) continue;
    const page = pagePath(r.keys?.[1] ?? "");
    const k = `${query}\u0000${page}`;
    const e = m.get(k) ?? { query, page, clicks: 0, impressions: 0, posSum: 0 };
    e.clicks += r.clicks;
    e.impressions += r.impressions;
    e.posSum += r.position * Math.max(1, r.impressions);
    m.set(k, e);
  }
  return [...m.values()].map((e) => ({
    query: e.query,
    page: e.page,
    locale: localeOf(e.page),
    clicks: Math.round(e.clicks),
    impressions: Math.round(e.impressions),
    ctr: e.impressions ? Math.round((e.clicks / e.impressions) * 10_000) / 10_000 : 0,
    position: Math.round((e.posSum / Math.max(1, e.impressions)) * 100) / 100,
  }));
}

export type DailyRow = { day: string; clicks: number; impressions: number; ctr: number; position: number };

/** API rows (keys = [date]) → seo_daily rows. */
export const toDailyRows = (rows: GscApiRow[]): DailyRow[] =>
  rows
    .filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.keys?.[0] ?? ""))
    .map((r) => ({
      day: r.keys![0],
      clicks: Math.round(r.clicks),
      impressions: Math.round(r.impressions),
      ctr: Math.round(r.ctr * 10_000) / 10_000,
      position: Math.round(r.position * 100) / 100,
    }));
