/**
 * End-to-end check of the admin against the production build (`npm run build` first):
 * UAE-only geo-lock, session gate, auto-ban after 5 failed logins, login/logout, and a CRUD
 * smoke test (leads, projects, articles, price import/export, SEO import).
 * Runs `next start` against an in-memory fake Supabase, so it needs no secrets or network.
 */
import { spawn, type ChildProcess } from "node:child_process";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { createFakeSupabase } from "./fake-supabase";

const PORT = Number(process.env.ADMIN_CHECK_PORT ?? 3105);
const FAKE_PORT = Number(process.env.ADMIN_CHECK_FAKE_PORT ?? 54329);
const BASE = `http://localhost:${PORT}`;
const KEY = "fake-service-role-key";
const USER = "owner";
const PASSWORD = `pw-${randomBytes(9).toString("hex")}`;
const TTL_MS = 300;

const IP_GOOD = "198.51.100.20";
const IP_BAD = "203.0.113.10";
const AE = { "x-vercel-ip-country": "AE" };

let failures = 0;
function check(ok: unknown, label: string, detail?: unknown) {
  if (ok) console.log(`  ✓ ${label}`);
  else {
    failures++;
    console.log(`  ✗ ${label}${detail === undefined ? "" : ` — ${typeof detail === "string" ? detail : JSON.stringify(detail)}`}`);
  }
}
const section = (t: string) => console.log(`\n${t}`);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ------------------------------------------------------------------ HTTP helpers
type Opts = { ip?: string; headers?: Record<string, string>; cookie?: string; method?: string; body?: BodyInit };

async function req(path: string, o: Opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method: o.method ?? "GET",
    redirect: "manual",
    body: o.body,
    headers: {
      "x-real-ip": o.ip ?? IP_GOOD,
      ...(o.method && o.method !== "GET" ? { Origin: BASE } : {}),
      ...(o.cookie ? { Cookie: o.cookie } : {}),
      ...o.headers,
    },
  });
  // React separates adjacent text nodes with <!-- --> in server HTML.
  const text = (await res.text()).replace(/<!-- -->/g, "");
  return { status: res.status, headers: res.headers, text, location: res.headers.get("location") ?? "" };
}

const unescape = (s: string) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

type Form = { hidden: Record<string, string>; names: Set<string>; html: string };

/** Server-rendered forms (React renders hidden $ACTION_* fields so they work without JS). */
function forms(html: string): Form[] {
  return [...html.matchAll(/<form\b[^>]*>([\s\S]*?)<\/form>/g)].map(([, inner]) => {
    const hidden: Record<string, string> = {};
    const names = new Set<string>();
    for (const [, , attrs] of inner.matchAll(/<(input|textarea|select|button)\b([^>]*)>/g)) {
      const a: Record<string, string> = {};
      for (const [, k, v] of attrs.matchAll(/([^\s=/]+)(?:="([^"]*)")?/g)) a[k] = unescape(v ?? "");
      if (!a.name) continue;
      names.add(a.name);
      if (a.type === "hidden") hidden[a.name] = a.value ?? "";
    }
    return { hidden, names, html: inner };
  });
}

function formWith(html: string, field: string): Form {
  const f = forms(html).find((x) => x.names.has(field));
  if (!f) throw new Error(`no form with field "${field}"`);
  return f;
}

/** Submits a server-rendered form the way a browser without JS would (multipart POST to the page). */
async function submit(path: string, form: Form, fields: Record<string, string | Blob>, o: Opts = {}) {
  const body = new FormData();
  for (const [k, v] of Object.entries(form.hidden)) body.append(k, v);
  for (const [k, v] of Object.entries(fields)) {
    if (k in form.hidden) body.delete(k);
    if (v instanceof File) body.append(k, v, v.name);
    else body.append(k, v);
  }
  return req(path, { ...o, method: "POST", body, headers: { ...AE, ...o.headers } });
}

function cookieFrom(headers: Headers): { pair: string; raw: string } | null {
  const raw = headers.getSetCookie().find((c) => c.startsWith("__Host-ata_admin="));
  return raw ? { pair: raw.split(";")[0], raw } : null;
}

// ------------------------------------------------------------------ servers
async function waitFor(url: string, ms = 60_000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      const r = await fetch(url, { redirect: "manual" });
      if (r.status < 500) return;
    } catch {
      /* not up yet */
    }
    await sleep(300);
  }
  throw new Error(`server did not start: ${url}`);
}

async function main() {
  const fake = createFakeSupabase(KEY);
  const fakeServer = await fake.listen(FAKE_PORT);
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    NODE_ENV: "production",
    SUPABASE_URL: `http://127.0.0.1:${FAKE_PORT}`,
    SUPABASE_SERVICE_ROLE_KEY: KEY,
    IP_HASH_SALT: "admin-check-salt",
    ADMIN_USER: USER,
    ADMIN_PASSWORD_HASH: bcrypt.hashSync(PASSWORD, 10),
    ADMIN_SESSION_SECRET: randomBytes(32).toString("hex"),
    BLOCKLIST_TTL_MS: String(TTL_MS),
    RESEND_API_KEY: "",
    TURNSTILE_SECRET_KEY: "",
  };
  const next: ChildProcess = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  let log = "";
  next.stdout?.on("data", (d) => (log += d));
  next.stderr?.on("data", (d) => (log += d));

  try {
    await waitFor(`${BASE}/robots.txt`);
    await run(fake);
  } catch (e) {
    failures++;
    console.error("\nAborted:", e);
    console.error(log.slice(-4000));
  } finally {
    next.kill("SIGTERM");
    fakeServer.close();
  }
  if (failures && process.env.ADMIN_CHECK_LOG) console.log(log.slice(-6000));
  console.log(failures ? `\n${failures} admin check(s) failed.` : "\nAll admin checks passed.");
  process.exit(failures ? 1 : 0);
}

// ------------------------------------------------------------------ checks
async function run(fake: ReturnType<typeof createFakeSupabase>) {
  const dump = (t: string) => fake.table(t);

  section("Geo-lock (UAE only)");
  for (const [label, h] of [
    ["no country header", {}],
    ["US", { "x-vercel-ip-country": "US" }],
    ["SA", { "x-vercel-ip-country": "SA" }],
  ] as const) {
    const r = await req("/admin", { headers: h });
    check(r.status === 404, `/admin from ${label} → 404`, r.status);
    const l = await req("/admin/login", { headers: h });
    check(l.status === 404, `/admin/login from ${label} → 404`, l.status);
  }
  const loginPage = await req("/admin/login", { headers: AE });
  const loginForm = formWith(loginPage.text, "password");
  const geoPost = await submit("/admin/login", loginForm, { user: USER, password: PASSWORD }, { headers: { "x-vercel-ip-country": "US" } });
  check(geoPost.status === 404 && !cookieFrom(geoPost.headers), "login action posted from US → 404, no cookie", geoPost.status);

  section("Session gate and headers");
  const root = await req("/admin", { headers: AE });
  check(root.status === 303 && root.location === "/admin/login", "/admin without session → 303 /admin/login", [root.status, root.location]);
  const leadsNoSession = await req("/admin/leads?status=new", { headers: AE });
  check(leadsNoSession.status === 303 && leadsNoSession.location.startsWith("/admin/login?next=%2Fadmin%2Fleads"), "deep link keeps ?next=", leadsNoSession.location);
  const exportNoSession = await req("/admin/prices/export", { headers: AE });
  check(exportNoSession.status === 303, "price export without session → 303", exportNoSession.status);
  const forged = await req("/admin", { headers: AE, cookie: "__Host-ata_admin=eyJ1Ijoib3duZXIiLCJpYXQiOjEsImV4cCI6OTk5OTk5OTk5OX0.AAAA" });
  check(forged.status === 303, "forged session cookie → 303", forged.status);
  check(loginPage.status === 200, "/admin/login from AE → 200", loginPage.status);
  check(/noindex/.test(loginPage.headers.get("x-robots-tag") ?? ""), "X-Robots-Tag: noindex", loginPage.headers.get("x-robots-tag"));
  check(loginPage.headers.get("cache-control") === "no-store", "Cache-Control: no-store", loginPage.headers.get("cache-control"));
  check(/script-src [^;]*'nonce-[^']+'/.test(loginPage.headers.get("content-security-policy") ?? ""), "nonce CSP on admin");
  check(/<meta name="robots" content="noindex/.test(loginPage.text), "<meta robots noindex>");
  const robots = await req("/robots.txt");
  check(/Disallow: \/admin/.test(robots.text), "robots.txt disallows /admin");
  const sitemap = await req("/sitemap.xml");
  check(sitemap.status === 200 && !sitemap.text.includes("/admin"), "sitemap has no /admin URLs");

  section("Auto-ban after 5 failed logins");
  for (let i = 1; i <= 4; i++) {
    const r = await submit("/admin/login", loginForm, { user: USER, password: `wrong-${i}` }, { ip: IP_BAD });
    check(r.status === 200 && r.text.includes("Wrong username or password.") && !cookieFrom(r.headers), `failed login ${i} → error message`, r.status);
  }
  const fifth = await submit("/admin/login", loginForm, { user: "someone", password: "wrong-5" }, { ip: IP_BAD });
  check(fifth.status === 404, "failed login 5 → 404 (banned)", fifth.status);
  const ban = dump("blocked_ips").find((b) => b.reason === "admin_login_failed");
  const hours = ban ? (Date.parse(String(ban.expires_at)) - Date.now()) / 36e5 : 0;
  check(ban && hours > 23 && hours <= 24, "blocked_ips row, expires in 24 h", ban);
  check(ban && !JSON.stringify(ban).includes(IP_BAD), "blocked_ips stores a hash, not the raw IP");
  await sleep(TTL_MS + 200);
  const afterBan = await req("/admin/login", { ip: IP_BAD, headers: AE });
  check(afterBan.status === 404, "banned IP: /admin/login → 404", afterBan.status);
  const bannedGood = await submit("/admin/login", loginForm, { user: USER, password: PASSWORD }, { ip: IP_BAD });
  check(bannedGood.status === 404 && !cookieFrom(bannedGood.headers), "banned IP: correct password still → 404", bannedGood.status);
  const otherIp = await req("/admin/login", { headers: AE });
  check(otherIp.status === 200, "other IPs unaffected", otherIp.status);
  const events = dump("admin_events").map((e) => e.action);
  check(events.filter((a) => a === "login_fail").length === 5 && events.includes("login_ban"), "audit log: 5 × login_fail + login_ban", events);
  check(!JSON.stringify(dump("admin_events")).includes("wrong-"), "audit log never stores passwords");

  section("Login");
  const evil = await submit("/admin/login", loginForm, { user: USER, password: PASSWORD, next: "https://evil.example/" });
  check(evil.status === 303 && evil.location === "/admin", "?next= to another site is ignored", evil.location);
  const deep = await submit("/admin/login", loginForm, { user: ` ${USER.toUpperCase()} `, password: PASSWORD, next: "/admin/leads?status=new" });
  check(deep.status === 303 && deep.location === "/admin/leads?status=new", "login → 303 to ?next=", [deep.status, deep.location]);
  const c = cookieFrom(deep.headers);
  check(c, "session cookie set", deep.headers.getSetCookie());
  if (!c) throw new Error("cannot continue without a session");
  const attrs = c.raw.toLowerCase();
  check(
    ["httponly", "secure", "samesite=strict", "path=/", "max-age=43200"].every((a) => attrs.includes(a)) && !attrs.includes("domain="),
    "cookie: __Host-, HttpOnly, Secure, SameSite=Strict, 12 h",
    c.raw,
  );
  const cookie = c.pair;
  const dash = await req("/admin", { headers: AE, cookie });
  check(dash.status === 200 && dash.text.includes("Dashboard"), "dashboard → 200", dash.status);
  check(/noindex/.test(dash.headers.get("x-robots-tag") ?? ""), "dashboard X-Robots-Tag noindex");
  const away = await req("/admin", { headers: { "x-vercel-ip-country": "GB" }, cookie });
  check(away.status === 404, "valid session from outside the UAE → 404", away.status);
  const loginAgain = await req("/admin/login", { headers: AE, cookie });
  check(loginAgain.status === 307 || loginAgain.status === 303, "login page with a session redirects to the panel", loginAgain.status);

  section("Leads");
  const seeded = (await (
    await fetch(`http://127.0.0.1:${FAKE_PORT}/__seed`, {
      method: "POST",
      body: JSON.stringify({
        leads: [
          {
            form_type: "rfq",
            locale: "en",
            name: "Test Contact",
            company: "Example Trading LLC",
            email: "buyer@example.com",
            phone: "0501234567",
            message: "Need an AMF panel for a 250 kVA genset",
            payload: { product: "amf" },
            utm: { gclid: "abc" },
            source_page: "/products/amf-panels",
            ip_hash: "x",
          },
        ],
      }),
    })
  ).json()) as { leads: { id: string }[] };
  const leadId = seeded.leads[0].id;
  const leads = await req("/admin/leads", { headers: AE, cookie });
  check(leads.status === 200 && leads.text.includes("Test Contact"), "leads list shows the lead", leads.status);
  const search = await req(`/admin/leads?q=${encodeURIComponent('example") ,or(x')}`, { headers: AE, cookie });
  check(search.status === 200, "search with PostgREST syntax in it does not break the query", search.status);
  const leadPage = await req(`/admin/leads/${leadId}`, { headers: AE, cookie });
  check(leadPage.status === 200 && leadPage.text.includes("buyer@example.com") && leadPage.text.includes("google ads"), "lead detail with source", leadPage.status);
  const leadForm = formWith(leadPage.text, "status");
  const upd = await submit(`/admin/leads/${leadId}`, leadForm, { status: "contacted", assignee: "Sales", notes: "Called back" }, { cookie });
  const lead = () => dump("leads").find((l) => l.id === leadId)!;
  check(upd.status === 303 && upd.location.includes("ok=saved") && lead().status === "contacted", "status → contacted", [upd.status, upd.location, lead().status]);
  // Server actions are POST endpoints: posting one elsewhere must not run it.
  for (const path of ["/en", "/admin/login"]) {
    const r = await submit(path, leadForm, { status: "lost", assignee: "", notes: "" });
    check(r.status >= 400 && lead().status === "contacted", `lead action posted to ${path} without a session is not run`, [r.status, lead().status]);
  }
  const hijackGeo = await submit(`/admin/leads/${leadId}`, leadForm, { status: "lost", assignee: "", notes: "" }, { cookie, headers: { "x-vercel-ip-country": "US" } });
  check(hijackGeo.status === 404 && lead().status === "contacted", "lead action from outside the UAE, even with a session → 404", hijackGeo.status);
  const badStatus = await submit(`/admin/leads/${leadId}`, leadForm, { status: "hacked", assignee: "", notes: "" }, { cookie });
  check(lead().status === "contacted" && badStatus.location.includes("err=invalid"), "invalid status rejected", badStatus.location);

  section("Projects");
  const newProject = await req("/admin/projects/new", { headers: AE, cookie });
  const pForm = formWith(newProject.text, "title_en");
  const pFields = {
    title_en: "Test MDB for a warehouse",
    title_ar: "لوحة توزيع رئيسية لمستودع",
    slug: "test-mdb-warehouse",
    sector: "",
    emirate: "Sharjah",
    city: "SAIF Zone",
    scope: "MDB, ATS",
    summary_en: "Summary",
    summary_ar: "ملخص",
    body_en: "Body",
    body_ar: "نص",
  };
  const created = await submit("/admin/projects/new", pForm, pFields, { cookie });
  const project = dump("projects").find((p) => p.slug === "test-mdb-warehouse");
  check(created.status === 303 && project && created.location.startsWith(`/admin/projects/${project.id}`), "create project", [created.status, created.location]);
  check(project && project.published === false && project.client_named === false, "new project is a draft with the client unnamed");
  const dup = await submit("/admin/projects/new", pForm, pFields, { cookie });
  check(dup.location.includes("err=slug"), "duplicate slug → err=slug", dup.location);
  const pPage = await req(`/admin/projects/${project?.id}`, { headers: AE, cookie });
  check(pPage.status === 200 && pPage.text.includes("Test MDB for a warehouse"), "project edit page");

  section("Articles (⚠️ owner review)");
  const newArticle = await req("/admin/articles/new", { headers: AE, cookie });
  const aForm = formWith(newArticle.text, "title_en");
  const aFields = {
    title_en: "DEWA connection rules for generator changeover panels",
    title_ar: "قواعد ربط لوحات التحويل للمولدات مع شبكة ديوا",
    description_en: "d",
    description_ar: "d",
    slug: "dewa-changeover-rules",
    body_en: "## Heading\n\nText",
    body_ar: "## عنوان\n\nنص",
    faq_en: "Q: One?\nA: Yes.",
    faq_ar: "",
    needs_review: "on",
    published: "on",
  };
  const art = await submit("/admin/articles/new", aForm, aFields, { cookie });
  const article = dump("articles").find((a) => a.slug === "dewa-changeover-rules");
  check(art.location.includes("err=review") && article?.published === false, "publishing a ⚠️ article without review → saved as draft", [art.location, article?.published]);
  check(Array.isArray(article?.faq_en) && (article.faq_en as unknown[]).length === 1, "FAQ text parsed into pairs", article?.faq_en);
  const aPage = await req(`/admin/articles/${article?.id}`, { headers: AE, cookie });
  const reviewForm = forms(aPage.text).find((f) => f.html.includes("Record review"));
  check(reviewForm, "owner review form shown for a ⚠️ article");
  if (reviewForm) await submit(`/admin/articles/${article?.id}`, reviewForm, { confirm: "on" }, { cookie });
  const reviewed = dump("articles").find((a) => a.id === article?.id);
  check(reviewed?.reviewed_at && reviewed.reviewed_by === USER, "owner review recorded with who/when", reviewed?.reviewed_by);
  const aPage2 = await req(`/admin/articles/${article?.id}`, { headers: AE, cookie });
  const pub = await submit(`/admin/articles/${article?.id}`, formWith(aPage2.text, "title_en"), { ...aFields, id: String(article?.id) }, { cookie });
  check(pub.location.includes("ok=saved") && dump("articles").find((a) => a.id === article?.id)?.published === true, "after review it publishes", pub.location);
  // Public site: the cached article list is revalidated on save, so the article is live at once.
  const live = await req("/en/news/dewa-changeover-rules");
  check(live.status === 200 && live.text.includes(aFields.title_en) && live.text.includes('"@type":"Article"'), "published admin article is live at /en/news/<slug> with Article JSON-LD", live.status);
  const liveAr = await req("/ar/news/dewa-changeover-rules");
  check(liveAr.status === 200 && liveAr.text.includes(aFields.title_ar), "and at /ar/news/<slug>", liveAr.status);
  const list = await req("/en/news");
  check(list.text.includes("/en/news/dewa-changeover-rules"), "listed on /en/news");
  const map = await req("/sitemap.xml");
  check(map.status === 200 && map.text.includes("/en/news/dewa-changeover-rules"), "in the sitemap", map.status);
  const clash = await submit("/admin/articles/new", aForm, { ...aFields, slug: "mdb-vs-smdb-vs-db", needs_review: "" }, { cookie });
  check(clash.location.includes("err=slugsite") && !dump("articles").some((a) => a.slug === "mdb-vs-smdb-vs-db"), "slug of a built-in article is refused", clash.location);
  const edit = await submit(`/admin/articles/${article?.id}`, formWith(aPage2.text, "title_en"), { ...aFields, id: String(article?.id), body_en: "## Heading\n\nChanged text" }, { cookie });
  const afterEdit = dump("articles").find((a) => a.id === article?.id);
  check(edit.location.includes("err=review") && afterEdit?.published === false && afterEdit.reviewed_at === null, "editing a reviewed ⚠️ article needs a new review", [edit.location, afterEdit?.published]);
  const gone = await req("/en/news/dewa-changeover-rules");
  check(gone.status === 404, "unpublished article disappears from the public site", gone.status);

  section("Price list (admin only)");
  const pricesPage = await req("/admin/prices", { headers: AE, cookie });
  const iForm = formWith(pricesPage.text, "dry_run");
  const csv = "SKU,Brand,Description,Unit,Cost,Selling Price,Currency,Valid Until\r\nTEST-1,ABB,MCB 1P 16A,pc,10,15.5,,31/12/2027\r\nTEST-2,Schneider Electric,MCCB 250A,pc,400,520,AED,\r\n,ABB,No SKU,,,,,\r\n";
  const dry = await submit("/admin/prices", iForm, { file: new File([csv], "prices.csv", { type: "text/csv" }), dry_run: "on" }, { cookie });
  check(dry.status === 200 && dry.text.includes("2 valid row(s)") && dry.text.includes("nothing saved") && dump("price_list_items").length === 0, "dry run reports rows and saves nothing", dry.status);
  const imp = await submit("/admin/prices", iForm, { file: new File([csv], "prices.csv", { type: "text/csv" }) }, { cookie });
  check(imp.text.includes("2 saved") && dump("price_list_items").length === 2, "import saves valid rows", dump("price_list_items").length);
  check(imp.text.includes("Row 4"), "invalid row reported with its row number");
  const csv2 = "SKU,Description,Price\nTEST-1,MCB 1P 16A,16.25\n";
  await submit("/admin/prices", iForm, { file: new File([csv2], "update.csv", { type: "text/csv" }) }, { cookie });
  const items = dump("price_list_items");
  check(items.length === 2 && items.find((i) => i.sku === "TEST-1")?.price === 16.25, "re-import updates by SKU (no duplicates)", items);
  const exp = await req("/admin/prices/export", { headers: AE, cookie });
  check(
    exp.status === 200 && /text\/csv/.test(exp.headers.get("content-type") ?? "") && exp.text.includes("TEST-2") && exp.headers.get("cache-control") === "no-store",
    "CSV export (no-store)",
    exp.status,
  );
  const bad = await submit("/admin/prices", iForm, { file: new File(["not a spreadsheet"], "x.pdf") }, { cookie });
  check(bad.text.includes("Only .csv and .xlsx"), "other file types rejected");
  for (const path of ["/en", "/ar", "/en/products"]) {
    const pg = await req(path);
    check(!pg.text.includes("16.25") && !pg.text.includes("TEST-1"), `no prices on public ${path}`);
  }

  section("SEO snapshot");
  const seoPage = await req("/admin/seo", { headers: AE, cookie });
  const sForm = formWith(seoPage.text, "date");
  const gsc = "Top queries,Clicks,Impressions,CTR,Position\namf panel uae,3,240,1.25%,7.4\nswitchgear sharjah,0,80,0%,21\n";
  const seo = await submit("/admin/seo", sForm, { date: "2026-12-07", file: new File([gsc], "Queries.csv", { type: "text/csv" }) }, { cookie });
  check(seo.location.includes("ok=imported") && dump("seo_snapshots").length === 2, "GSC Queries CSV imported", seo.location);
  const seoView = await req("/admin/seo", { headers: AE, cookie });
  check(seoView.text.includes("amf panel uae"), "quick win listed");
  for (const path of ["/admin/clicks", "/admin/report", "/admin/security", "/admin/articles", "/admin/projects", "/admin/prices/new"]) {
    const r = await req(path, { headers: AE, cookie });
    check(r.status === 200, `${path} → 200`, r.status);
  }

  section("Logout");
  const logoutForm = forms(dash.text).find((f) => f.html.includes("Sign out"));
  if (!logoutForm) throw new Error("logout form not found");
  const out = await submit("/admin", logoutForm, {}, { cookie });
  const cleared = out.headers.getSetCookie().find((x) => x.startsWith("__Host-ata_admin="));
  check(out.status === 303 && out.location === "/admin/login" && cleared && /expires=Thu, 01 Jan 1970|max-age=0/i.test(cleared), "logout clears the cookie", [out.status, cleared]);
  check(dump("admin_events").some((e) => e.action === "logout" && e.actor === USER), "logout logged");
}

main();
