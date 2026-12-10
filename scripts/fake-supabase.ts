/**
 * In-memory stand-in for the parts of Supabase the site uses (PostgREST subset + Storage),
 * for end-to-end tests without a real project. Also fakes the two outside APIs the cron jobs
 * call: Google (OAuth token + Search Console searchAnalytics) and Resend. Not for production use.
 */
import { createServer, type IncomingMessage, type Server } from "node:http";
import { createVerify, randomUUID } from "node:crypto";

type Row = Record<string, unknown>;

const UUID_TABLES = new Set(["leads", "lead_files", "projects", "articles", "price_list_items"]);
/** Unique keys; "a,b" is a composite key. */
const UNIQUE: Record<string, string[]> = {
  projects: ["slug"],
  articles: ["slug"],
  price_list_items: ["sku"],
  lead_files: ["path"],
  seo_snapshots: ["taken_on,query,page"],
  seo_runs: ["taken_on"],
  seo_daily: ["day"],
  report_log: ["kind,period_end"],
};
const clash = (key: string, a: Row, b: Row) => key.split(",").every((c) => a[c] !== null && a[c] !== undefined && a[c] === b[c]);
const DEFAULTS: Record<string, () => Row> = {
  leads: () => ({ status: "new", payload: {}, assignee: null, notes: null, updated_at: new Date().toISOString() }),
  projects: () => ({ client_named: false, published: false, images: null, scope: null, updated_at: new Date().toISOString() }),
  articles: () => ({ needs_review: false, published: false, faq_en: [], faq_ar: [], reviewed_at: null, reviewed_by: null, updated_at: new Date().toISOString() }),
  price_list_items: () => ({ currency: "AED", updated_at: new Date().toISOString() }),
  seo_snapshots: () => ({ page: "" }),
  report_log: () => ({ sent_at: new Date().toISOString(), meta: null }),
};

/** Search Console rows the fake serves for dimensions [query, page]; replace with POST /__gsc. */
export type GscFixtureRow = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number };

export type FakeOptions = { googlePublicKey?: string; resendKey?: string; gscRows?: GscFixtureRow[] };

export function createFakeSupabase(key: string, opts: FakeOptions = {}) {
  const tables = new Map<string, Row[]>();
  const emails: Row[] = [];
  const gscCalls: Row[] = [];
  let gscRows: GscFixtureRow[] = opts.gscRows ?? [];
  const objects = new Map<string, Uint8Array>(); // "bucket/path" → bytes
  let seq = 1;
  const table = (t: string) => {
    if (!tables.has(t)) tables.set(t, []);
    return tables.get(t)!;
  };

  const insertRow = (t: string, input: Row, upsertOn?: string): Row => {
    const rows = table(t);
    if (upsertOn) {
      const existing = rows.find((r) => input[upsertOn] !== null && input[upsertOn] !== undefined && r[upsertOn] === input[upsertOn]);
      if (existing) return Object.assign(existing, input);
    }
    for (const col of UNIQUE[t] ?? []) {
      if (rows.some((r) => clash(col, input, r))) {
        throw Object.assign(new Error(`duplicate key value violates unique constraint (23505) on ${col}`), { status: 409 });
      }
    }
    const row: Row = {
      id: UUID_TABLES.has(t) ? randomUUID() : seq++,
      created_at: new Date().toISOString(),
      ...(DEFAULTS[t]?.() ?? {}),
      ...input,
    };
    rows.push(row);
    return row;
  };

  return {
    tables,
    objects,
    emails,
    gscCalls,
    table,
    insertRow,
    listen(port: number): Promise<Server> {
      const server = createServer(async (req, res) => {
        // Browsers PUT to signed upload URLs from the site's origin, as with real Supabase.
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "authorization,apikey,content-type,x-upsert,cache-control");
        if (req.method === "OPTIONS") {
          res.writeHead(204);
          return res.end();
        }
        const send = (status: number, body?: unknown, headers: Record<string, string> = {}) => {
          res.writeHead(status, { "Content-Type": "application/json", ...headers });
          res.end(body === undefined ? "" : typeof body === "string" ? body : JSON.stringify(body));
        };
        try {
          const url = new URL(req.url ?? "/", "http://fake");
          const raw = await readBody(req);
          // Test helpers.
          if (url.pathname === "/__dump") return send(200, table(url.searchParams.get("table") ?? ""));
          if (url.pathname === "/__emails") return send(200, emails);
          if (url.pathname === "/__gsc" && req.method === "POST") {
            gscRows = JSON.parse(raw.toString() || "[]") as GscFixtureRow[];
            return send(200, { rows: gscRows.length });
          }
          if (url.pathname === "/__gsc_calls") return send(200, gscCalls);

          // ------------------------------------------------- Google OAuth (service account, jwt-bearer)
          if (url.pathname === "/__google/token" && req.method === "POST") {
            const form = new URLSearchParams(raw.toString());
            const jwt = form.get("assertion") ?? "";
            const [h, c, sig] = jwt.split(".");
            if (form.get("grant_type") !== "urn:ietf:params:oauth:grant-type:jwt-bearer" || !h || !c || !sig) return send(400, { error: "invalid_grant" });
            const claims = JSON.parse(Buffer.from(c, "base64url").toString()) as { iss?: string; scope?: string; exp?: number };
            const signed = !opts.googlePublicKey || createVerify("RSA-SHA256").update(`${h}.${c}`).verify(opts.googlePublicKey, Buffer.from(sig, "base64url"));
            if (!signed || !claims.iss || !claims.scope?.includes("webmasters") || (claims.exp ?? 0) * 1000 < Date.now()) return send(400, { error: "invalid_grant" });
            return send(200, { access_token: "fake-google-token", token_type: "Bearer", expires_in: 3600 });
          }
          // --------------------------------------------- Search Console searchAnalytics.query
          const sa = /^\/__google\/webmasters\/v3\/sites\/([^/]+)\/searchAnalytics\/query$/.exec(url.pathname);
          if (sa && req.method === "POST") {
            if (req.headers.authorization !== "Bearer fake-google-token") return send(401, { error: { code: 401 } });
            const q = JSON.parse(raw.toString()) as { startDate: string; endDate: string; dimensions: string[]; rowLimit: number; startRow?: number };
            gscCalls.push({ site: decodeURIComponent(sa[1]), ...q });
            let rows: GscFixtureRow[];
            if (q.dimensions.join() === "date") {
              rows = [];
              // Final data stops 2 days before endDate, as in the real API.
              for (let d = Date.parse(q.startDate); d <= Date.parse(q.endDate) - 2 * 864e5; d += 864e5) {
                const day = new Date(d).toISOString().slice(0, 10);
                const n = new Date(d).getUTCDate();
                rows.push({ keys: [day], clicks: n % 5, impressions: 40 + n, ctr: (n % 5) / (40 + n), position: 12 - (n % 7) });
              }
            } else rows = gscRows;
            const start = q.startRow ?? 0;
            return send(200, { rows: rows.slice(start, start + q.rowLimit), responseAggregationType: "byPage" });
          }
          // ------------------------------------------------------------- Resend
          if (url.pathname === "/__resend/emails" && req.method === "POST") {
            if (opts.resendKey && req.headers.authorization !== `Bearer ${opts.resendKey}`) return send(401, { message: "bad key" });
            const mail = JSON.parse(raw.toString()) as Row;
            emails.push({ ...mail, at: new Date().toISOString() });
            return send(200, { id: randomUUID() });
          }
          if (url.pathname === "/__seed" && req.method === "POST") {
            const body = JSON.parse(raw.toString() || "{}") as Record<string, Row[]>;
            const out: Record<string, Row[]> = {};
            for (const [t, rows] of Object.entries(body)) out[t] = rows.map((r) => insertRow(t, r));
            return send(200, out);
          }
          // Public signed URLs (uploads/downloads by token) skip the key check, like Supabase.
          const signedUpload = /^\/storage\/v1\/object\/upload\/sign\/([^/]+)\/(.+)$/.exec(url.pathname);
          if (signedUpload && req.method === "PUT" && url.searchParams.get("token")) {
            objects.set(`${signedUpload[1]}/${decodeURIComponent(signedUpload[2])}`, new Uint8Array(raw));
            return send(200, { Key: signedUpload[2] });
          }
          const signedGet = /^\/storage\/v1\/object\/sign\/([^/]+)\/(.+)$/.exec(url.pathname);
          if (signedGet && req.method === "GET" && url.searchParams.get("token")) {
            const bytes = objects.get(`${signedGet[1]}/${decodeURIComponent(signedGet[2])}`);
            if (!bytes) return send(404, { error: "not found" });
            res.writeHead(200, { "Content-Type": "application/octet-stream" });
            return res.end(Buffer.from(bytes));
          }
          const publicGet = /^\/storage\/v1\/object\/public\/([^/]+)\/(.+)$/.exec(url.pathname);
          if (publicGet && req.method === "GET") {
            const bytes = objects.get(`${publicGet[1]}/${decodeURIComponent(publicGet[2])}`);
            if (!bytes) return send(404, { error: "not found" });
            res.writeHead(200, { "Content-Type": /\.png$/.test(publicGet[2]) ? "image/png" : /\.webp$/.test(publicGet[2]) ? "image/webp" : "image/jpeg" });
            return res.end(Buffer.from(bytes));
          }
          if (req.headers.apikey !== key) return send(401, { message: "Invalid API key" });

          // ------------------------------------------------------------ storage
          if (url.pathname.startsWith("/storage/v1/")) {
            const p = url.pathname.slice("/storage/v1".length);
            let m: RegExpExecArray | null;
            if ((m = /^\/object\/upload\/sign\/([^/]+)\/(.+)$/.exec(p)) && req.method === "POST") {
              return send(200, { url: `/object/upload/sign/${m[1]}/${m[2]}?token=t-${randomUUID()}` });
            }
            if ((m = /^\/object\/sign\/([^/]+)\/(.+)$/.exec(p)) && req.method === "POST") {
              if (!objects.has(`${m[1]}/${decodeURIComponent(m[2])}`)) return send(404, { error: "Object not found" });
              return send(200, { signedURL: `/object/sign/${m[1]}/${m[2]}?token=t-${randomUUID()}` });
            }
            if ((m = /^\/object\/list\/([^/]+)$/.exec(p)) && req.method === "POST") {
              const { prefix = "" } = JSON.parse(raw.toString() || "{}") as { prefix?: string };
              const seen = new Map<string, { name: string; id: string | null; created_at: string | null }>();
              for (const k of objects.keys()) {
                if (!k.startsWith(`${m[1]}/${prefix}`)) continue;
                const rest = k.slice(m[1].length + 1 + prefix.length);
                const [first, ...more] = rest.split("/");
                if (!seen.has(first)) seen.set(first, more.length ? { name: first, id: null, created_at: null } : { name: first, id: randomUUID(), created_at: new Date().toISOString() });
              }
              return send(200, [...seen.values()]);
            }
            if ((m = /^\/object\/([^/]+)$/.exec(p)) && req.method === "DELETE") {
              const { prefixes = [] } = JSON.parse(raw.toString() || "{}") as { prefixes?: string[] };
              for (const x of prefixes) objects.delete(`${m[1]}/${x}`);
              return send(200, []);
            }
            if ((m = /^\/object\/([^/]+)\/(.+)$/.exec(p)) && req.method === "GET") {
              const bytes = objects.get(`${m[1]}/${decodeURIComponent(m[2])}`);
              if (!bytes) return send(404, { error: "not found" });
              res.writeHead(200, { "Content-Type": "application/octet-stream" });
              return res.end(Buffer.from(bytes));
            }
            return send(404, { error: "unsupported storage call" });
          }

          // ---------------------------------------------------------------- rpc
          const rpc = /^\/rest\/v1\/rpc\/(\w+)$/.exec(url.pathname);
          if (rpc) {
            if (rpc[1] !== "rate_limit_hit") return send(404, { message: "unknown function" });
            const a = JSON.parse(raw.toString()) as { p_ip_hash: string; p_route: string; p_per_minute: number; p_per_day: number };
            insertRow("form_hits", { ip_hash: a.p_ip_hash, route: a.p_route });
            const now = Date.now();
            const hits = table("form_hits").filter((r) => r.ip_hash === a.p_ip_hash && r.route === a.p_route && now - Date.parse(String(r.created_at)) < 864e5);
            const lastMin = hits.filter((r) => now - Date.parse(String(r.created_at)) < 60_000).length;
            return send(200, lastMin <= a.p_per_minute && hits.length <= a.p_per_day);
          }

          // --------------------------------------------------------------- rest
          const rest = /^\/rest\/v1\/(\w+)$/.exec(url.pathname);
          if (!rest) return send(404, { message: "unsupported" });
          const t = rest[1];
          const prefer = String(req.headers.prefer ?? "");
          const match = filterFn(url.searchParams);
          if (req.method === "GET") {
            const all = table(t).filter(match);
            sortRows(all, url.searchParams.get("order"));
            const offset = Number(url.searchParams.get("offset") ?? 0);
            const limit = Number(url.searchParams.get("limit") ?? all.length);
            const page = all.slice(offset, offset + limit);
            const headers: Record<string, string> = prefer.includes("count=exact") ? { "Content-Range": `${offset}-${offset + page.length - 1}/${all.length}` } : {};
            return send(200, page, headers);
          }
          if (req.method === "POST") {
            const body = JSON.parse(raw.toString()) as Row | Row[];
            const upsertOn = prefer.includes("merge-duplicates") ? (url.searchParams.get("on_conflict") ?? undefined) : undefined;
            const rows = (Array.isArray(body) ? body : [body]).map((r) => insertRow(t, r, upsertOn));
            return prefer.includes("return=representation") ? send(201, rows) : send(201);
          }
          if (req.method === "PATCH") {
            const patch = JSON.parse(raw.toString()) as Row;
            const rows = table(t).filter(match);
            for (const col of UNIQUE[t] ?? []) {
              if (col.split(",").some((c) => patch[c] !== undefined) && rows.some((row) => table(t).some((r) => r !== row && clash(col, { ...row, ...patch }, r)))) {
                return send(409, { code: "23505", message: `duplicate key on ${col}` });
              }
            }
            rows.forEach((r) => Object.assign(r, patch));
            return prefer.includes("return=representation") ? send(200, rows) : send(204);
          }
          if (req.method === "DELETE") {
            const keep = table(t).filter((r) => !match(r));
            const removed = table(t).filter(match);
            tables.set(t, keep);
            return prefer.includes("return=representation") ? send(200, removed) : send(204);
          }
          return send(405, { message: "method not allowed" });
        } catch (e) {
          const status = (e as { status?: number }).status ?? 500;
          return send(status, { code: status === 409 ? "23505" : "XX000", message: (e as Error).message });
        }
      });
      return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
    },
  };
}

function readBody(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (c: Buffer) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

// -------------------------------------------------------------- PostgREST filters
const RESERVED = new Set(["select", "order", "limit", "offset", "on_conflict"]);

function unquote(v: string) {
  return v.startsWith('"') && v.endsWith('"') ? v.slice(1, -1).replace(/\\(.)/g, "$1") : v;
}

/** Splits on commas outside double quotes and parentheses. */
function splitTop(s: string): string[] {
  const out: string[] = [];
  let cur = "";
  let q = false;
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "\\" && q) {
      cur += c + s[++i];
      continue;
    }
    if (c === '"') q = !q;
    if (!q && c === "(") depth++;
    if (!q && c === ")") depth--;
    if (c === "," && !q && depth === 0) {
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
}

function test(value: unknown, op: string, arg: string): boolean {
  const v = value === null || value === undefined ? null : value;
  switch (op) {
    case "eq":
      return v !== null && String(v) === unquote(arg);
    case "neq":
      return v === null || String(v) !== unquote(arg);
    case "gt":
      return v !== null && String(v) > unquote(arg);
    case "gte":
      return v !== null && String(v) >= unquote(arg);
    case "lt":
      return v !== null && String(v) < unquote(arg);
    case "lte":
      return v !== null && String(v) <= unquote(arg);
    case "is":
      return arg === "null" ? v === null : String(v) === arg;
    case "ilike":
    case "like": {
      if (v === null) return false;
      const pattern = unquote(arg)
        .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
        .replace(/\*/g, ".*");
      return new RegExp(`^${pattern}$`, op === "ilike" ? "is" : "s").test(String(v));
    }
    case "in":
      return v !== null && splitTop(arg.replace(/^\(|\)$/g, "")).map(unquote).includes(String(v));
    default:
      throw new Error(`unsupported operator ${op}`);
  }
}

function condition(expr: string): (r: Row) => boolean {
  const m = /^([\w]+)\.(\w+)\.([\s\S]*)$/.exec(expr);
  if (!m) throw new Error(`bad filter ${expr}`);
  return (r) => test(r[m[1]], m[2], m[3]);
}

function filterFn(params: URLSearchParams): (r: Row) => boolean {
  const conds: ((r: Row) => boolean)[] = [];
  for (const [k, v] of params) {
    if (RESERVED.has(k)) continue;
    if (k === "or") {
      const parts = splitTop(v.replace(/^\(|\)$/g, "")).map(condition);
      conds.push((r) => parts.some((p) => p(r)));
    } else conds.push(condition(`${k}.${v}`));
  }
  return (r) => conds.every((c) => c(r));
}

function sortRows(rows: Row[], order: string | null) {
  if (!order) return;
  const keys = order.split(",").map((o) => {
    const [col, dir = "asc"] = o.split(".");
    return { col, desc: dir === "desc" };
  });
  rows.sort((a, b) => {
    for (const { col, desc } of keys) {
      const x = a[col];
      const y = b[col];
      if (x === y) continue;
      if (x === null || x === undefined) return 1;
      if (y === null || y === undefined) return -1;
      const c = String(x) < String(y) ? -1 : 1;
      return desc ? -c : c;
    }
    return 0;
  });
}
