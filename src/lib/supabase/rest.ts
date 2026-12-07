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
