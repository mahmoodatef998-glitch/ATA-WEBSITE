/**
 * Minimal server-only Supabase client over REST (PostgREST + Storage).
 * Runs on both edge (middleware) and node. Uses the service-role key, so it must
 * never be imported from a client component.
 */
const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabaseConfigured = () => Boolean(URL_ && KEY);

function headers(extra?: Record<string, string>): HeadersInit {
  return { apikey: KEY!, Authorization: `Bearer ${KEY}`, ...extra };
}

export class SupabaseError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

async function check(res: Response) {
  if (!res.ok) throw new SupabaseError(`${res.status} ${await res.text().catch(() => "")}`.slice(0, 500), res.status);
  return res;
}

export const db = {
  async insert<T = unknown>(table: string, rows: object | object[], returning = false): Promise<T[]> {
    const res = await check(
      await fetch(`${URL_}/rest/v1/${table}`, {
        method: "POST",
        headers: headers({ "Content-Type": "application/json", Prefer: returning ? "return=representation" : "return=minimal" }),
        body: JSON.stringify(rows),
        cache: "no-store",
      }),
    );
    return returning ? ((await res.json()) as T[]) : [];
  },
  async select<T = unknown>(table: string, query: string, signal?: AbortSignal): Promise<T[]> {
    const res = await check(await fetch(`${URL_}/rest/v1/${table}?${query}`, { headers: headers(), cache: "no-store", signal }));
    return (await res.json()) as T[];
  },
  /** Public-page read through Next's data cache, invalidated with revalidateTag(tag). */
  async selectCached<T = unknown>(table: string, query: string, opts: { tags: string[]; revalidate: number; timeoutMs?: number }): Promise<T[]> {
    const res = await check(
      await fetch(`${URL_}/rest/v1/${table}?${query}`, {
        headers: headers(),
        next: { tags: opts.tags, revalidate: opts.revalidate },
        signal: AbortSignal.timeout(opts.timeoutMs ?? 2500),
      }),
    );
    return (await res.json()) as T[];
  },
  /** Rows plus the exact total (PostgREST `Prefer: count=exact` → Content-Range "0-24/123"). */
  async selectWithCount<T = unknown>(table: string, query: string): Promise<{ rows: T[]; total: number }> {
    const res = await check(
      await fetch(`${URL_}/rest/v1/${table}?${query}`, { headers: headers({ Prefer: "count=exact" }), cache: "no-store" }),
    );
    const total = Number(res.headers.get("content-range")?.split("/")[1] ?? NaN);
    const rows = (await res.json()) as T[];
    return { rows, total: Number.isFinite(total) ? total : rows.length };
  },
  /** PATCH rows matching `filter` (e.g. "id=eq.<uuid>"). An empty filter is refused. */
  async update<T = unknown>(table: string, filter: string, patch: object, returning = false): Promise<T[]> {
    if (!filter) throw new Error("update without a filter");
    const res = await check(
      await fetch(`${URL_}/rest/v1/${table}?${filter}`, {
        method: "PATCH",
        headers: headers({ "Content-Type": "application/json", Prefer: returning ? "return=representation" : "return=minimal" }),
        body: JSON.stringify(patch),
        cache: "no-store",
      }),
    );
    return returning ? ((await res.json()) as T[]) : [];
  },
  /** DELETE rows matching `filter`. An empty filter is refused. */
  async remove<T = unknown>(table: string, filter: string, returning = false): Promise<T[]> {
    if (!filter) throw new Error("delete without a filter");
    const res = await check(
      await fetch(`${URL_}/rest/v1/${table}?${filter}`, {
        method: "DELETE",
        headers: headers({ Prefer: returning ? "return=representation" : "return=minimal" }),
        cache: "no-store",
      }),
    );
    return returning ? ((await res.json()) as T[]) : [];
  },
  /** Insert or merge on a unique column (`onConflict`). */
  async upsert(table: string, rows: object[], onConflict: string): Promise<void> {
    if (!rows.length) return;
    await check(
      await fetch(`${URL_}/rest/v1/${table}?on_conflict=${encodeURIComponent(onConflict)}`, {
        method: "POST",
        headers: headers({ "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }),
        body: JSON.stringify(rows),
        cache: "no-store",
      }),
    );
  },
  async rpc<T = unknown>(fn: string, args: object): Promise<T> {
    const res = await check(
      await fetch(`${URL_}/rest/v1/rpc/${fn}`, {
        method: "POST",
        headers: headers({ "Content-Type": "application/json" }),
        body: JSON.stringify(args),
        cache: "no-store",
      }),
    );
    return (await res.json()) as T;
  },
};

export const storage = {
  /** Signed upload URL: the browser PUTs the file straight to Storage (bypasses the 4.5 MB function body limit). */
  async createSignedUploadUrl(bucket: string, path: string): Promise<string> {
    const res = await check(
      await fetch(`${URL_}/storage/v1/object/upload/sign/${bucket}/${path}`, { method: "POST", headers: headers(), cache: "no-store" }),
    );
    const { url } = (await res.json()) as { url: string };
    return `${URL_}/storage/v1${url}`;
  },
  async download(bucket: string, path: string): Promise<{ bytes: Uint8Array; contentType: string | null }> {
    const res = await check(await fetch(`${URL_}/storage/v1/object/${bucket}/${path}`, { headers: headers(), cache: "no-store" }));
    return { bytes: new Uint8Array(await res.arrayBuffer()), contentType: res.headers.get("content-type") };
  },
  /** Short-lived download URL (admin only). `downloadAs` sets Content-Disposition to the original name. */
  async createSignedUrl(bucket: string, path: string, expiresIn = 600, downloadAs?: string): Promise<string> {
    const res = await check(
      await fetch(`${URL_}/storage/v1/object/sign/${bucket}/${path}`, {
        method: "POST",
        headers: headers({ "Content-Type": "application/json" }),
        body: JSON.stringify({ expiresIn }),
        cache: "no-store",
      }),
    );
    const { signedURL } = (await res.json()) as { signedURL: string };
    const url = `${URL_}/storage/v1${signedURL}`;
    return downloadAs ? `${url}${url.includes("?") ? "&" : "?"}download=${encodeURIComponent(downloadAs)}` : url;
  },
  /** Entries directly under `prefix`, oldest first. Folders have `id: null`. */
  async listEntries(bucket: string, prefix: string, limit = 1000, offset = 0): Promise<{ name: string; id: string | null; created_at: string | null }[]> {
    const res = await check(
      await fetch(`${URL_}/storage/v1/object/list/${bucket}`, {
        method: "POST",
        headers: headers({ "Content-Type": "application/json" }),
        body: JSON.stringify({ prefix, limit, offset, sortBy: { column: "created_at", order: "asc" } }),
        cache: "no-store",
      }),
    );
    return (await res.json()) as { name: string; id: string | null; created_at: string | null }[];
  },
  /** Objects (not folders) directly under `prefix`. */
  async list(bucket: string, prefix: string, limit = 1000, offset = 0) {
    return (await storage.listEntries(bucket, prefix, limit, offset)).filter((i) => i.id !== null);
  },
  /** Public URL (only for public buckets such as project-images). */
  publicUrl: (bucket: string, path: string) => `${URL_}/storage/v1/object/public/${bucket}/${path}`,
  async remove(bucket: string, paths: string[]) {
    if (!paths.length) return;
    await fetch(`${URL_}/storage/v1/object/${bucket}`, {
      method: "DELETE",
      headers: headers({ "Content-Type": "application/json" }),
      body: JSON.stringify({ prefixes: paths }),
      cache: "no-store",
    });
  },
};
