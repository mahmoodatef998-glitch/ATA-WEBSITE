import { afterEach, describe, expect, it, vi } from "vitest";
import { createVerify, generateKeyPairSync } from "node:crypto";
import { allArticles, articlePath } from "@/content/articles";
import { calendar } from "@/content/articles/calendar";
import { INSULATION, xlpeVsPvc } from "@/content/articles/xlpe-vs-pvc-armoured";
import { getRoutes } from "@/lib/routes";
import type { SeoRow } from "@/lib/admin/gsc";
import { byQuery } from "@/lib/admin/gsc";
import { localeOf, pagePath, pemFromEnv, searchAnalytics, serviceAccountJwt, toDailyRows, toSnapshotRows } from "./google";
import { MATCH_AT, bestMatch, indexPage, normalize, tokens } from "./match";
import { calendarPlan, findIdeas, nextTopics, sitePages } from "./plan";
import { assembleReport, searchSummary, splitPeriods, sumDaily, topQueriesWithChange, windows } from "./report";
import { addDays, compareDate, snapshotWindow } from "./snapshot";
import { cronAuthorized, goingLive } from "./cron";

const row = (query: string, page: string, clicks: number, impressions: number, position: number): SeoRow => ({
  query,
  page,
  clicks,
  impressions,
  ctr: impressions ? clicks / impressions : 0,
  position,
});

describe("Search Console API client", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("signs an RS256 service-account JWT that verifies with the public key", () => {
    const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
    const pem = privateKey.export({ type: "pkcs8", format: "pem" }).toString();
    const jwt = serviceAccountJwt("bot@project.iam.gserviceaccount.com", pem, Date.UTC(2026, 11, 10), "https://oauth2.googleapis.com/token");
    const [h, c, sig] = jwt.split(".");
    expect(JSON.parse(Buffer.from(h, "base64url").toString())).toEqual({ alg: "RS256", typ: "JWT" });
    const claims = JSON.parse(Buffer.from(c, "base64url").toString());
    expect(claims).toMatchObject({ iss: "bot@project.iam.gserviceaccount.com", scope: "https://www.googleapis.com/auth/webmasters.readonly", aud: "https://oauth2.googleapis.com/token" });
    expect(claims.exp - claims.iat).toBe(3600);
    expect(createVerify("RSA-SHA256").update(`${h}.${c}`).verify(publicKey, Buffer.from(sig, "base64url"))).toBe(true);
  });

  it("turns an env private key with literal \\n into PEM", () => {
    expect(pemFromEnv("-----BEGIN PRIVATE KEY-----\\nabc\\n-----END PRIVATE KEY-----\\n")).toBe("-----BEGIN PRIVATE KEY-----\nabc\n-----END PRIVATE KEY-----");
  });

  it("follows startRow until a short page", async () => {
    vi.stubEnv("GSC_PROPERTY", "sc-domain:example.com");
    const bodies: { startRow: number; rowLimit: number }[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init: RequestInit) => {
        expect(url).toContain("/sites/sc-domain%3Aexample.com/searchAnalytics/query");
        const b = JSON.parse(String(init.body));
        bodies.push(b);
        const n = b.startRow === 0 ? 2 : 1;
        return new Response(JSON.stringify({ rows: Array.from({ length: n }, (_, i) => ({ keys: [`q${b.startRow + i}`], clicks: 1, impressions: 2, ctr: 0.5, position: 3 })) }));
      }),
    );
    const rows = await searchAnalytics("t", { startDate: "2026-11-01", endDate: "2026-11-28", dimensions: ["query"] }, 50_000, 2);
    expect(rows.map((r) => r.keys![0])).toEqual(["q0", "q1", "q2"]);
    expect(bodies.map((b) => b.startRow)).toEqual([0, 2]);
    vi.unstubAllEnvs();
  });

  it("maps rows to paths and merges fragments, query strings and trailing slashes", () => {
    expect(pagePath("https://ataswg.com/ar/cables/?x=1#faq")).toBe("/ar/cables");
    expect(pagePath("https://ataswg.com/")).toBe("/");
    expect(localeOf("/ar/cables")).toBe("ar");
    expect(localeOf("/fonts/x")).toBeNull();
    const rows = toSnapshotRows([
      { keys: ["mdb panel", "https://ataswg.com/en/switchgear/mdb"], clicks: 2, impressions: 100, ctr: 0.02, position: 5 },
      { keys: ["mdb panel", "https://ataswg.com/en/switchgear/mdb#faq"], clicks: 1, impressions: 50, ctr: 0.02, position: 8 },
      { keys: ["", "https://ataswg.com/en"], clicks: 1, impressions: 1, ctr: 1, position: 1 },
    ]);
    expect(rows).toEqual([{ query: "mdb panel", page: "/en/switchgear/mdb", locale: "en", clicks: 3, impressions: 150, ctr: 0.02, position: 6 }]);
    expect(toDailyRows([{ keys: ["2026-12-01"], clicks: 3, impressions: 90, ctr: 0.033333, position: 7.456 }, { keys: ["bad"], clicks: 1, impressions: 1, ctr: 1, position: 1 }])).toEqual([
      { day: "2026-12-01", clicks: 3, impressions: 90, ctr: 0.0333, position: 7.46 },
    ]);
  });

  it("covers the 28 final days ending three days before the snapshot date", () => {
    expect(snapshotWindow("2026-12-10")).toEqual({ start: "2026-11-10", end: "2026-12-07" });
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("compares with a snapshot at least N days older, else the oldest", () => {
    const dates = ["2026-12-20", "2026-12-19", "2026-12-13", "2026-12-06"];
    expect(compareDate(dates, "2026-12-20", 7)).toBe("2026-12-13");
    expect(compareDate(dates, "2026-12-20", 14)).toBe("2026-12-06");
    expect(compareDate(["2026-12-20", "2026-12-19"], "2026-12-20", 7)).toBe("2026-12-19");
    expect(compareDate(["2026-12-20"], "2026-12-20", 7)).toBeUndefined();
  });
});

describe("query → page matching", () => {
  const pages = sitePages(new Date("2026-12-10T08:00:00Z"));
  const best = (q: string) => bestMatch(q, pages);

  it("normalizes Arabic spelling variants and strips stop words and numbers", () => {
    expect(normalize("إضاءة لوحةٌ الكهربائيّة")).toBe("اضاءه لوحه الكهرباييه");
    expect(normalize("وamf ٤٠٠")).toBe("و amf 400");
    expect(tokens("price of armoured cables in dubai 500")).toEqual(["armoured", "cable", "dubai"]);
    expect(tokens("الكابلات المسلحة")).toEqual(["كابل", "مسلح"]);
  });

  it("finds the specific page in English and Arabic", () => {
    expect(best("mdb panel uae")?.page.path).toBe("/switchgear/mdb");
    expect(best("amf panel price")?.page.path).toBe("/switchgear/amf-panels");
    expect(best("cable size calculator")?.page.path).toBe("/tools/cable-size-calculator");
    expect(best("كابلات مسلحة")?.page.path).toBe("/cables/armoured-cables");
    expect(best("لوحة تحكم المحركات")?.page.path).toBe("/switchgear/mcc");
    for (const q of ["mdb panel uae", "كابلات مسلحة"]) expect(best(q)!.score).toBeGreaterThanOrEqual(MATCH_AT);
  });

  it("reports topics we have no page for as gaps", () => {
    for (const q of ["ups battery", "transformer 1000 kva", "earthing system design"]) {
      const m = best(q);
      expect(m === null || m.score < MATCH_AT, q).toBe(true);
    }
  });

  it("weights rare words: a page with the rare word beats one with only common words", () => {
    const p = [
      indexPage("/a", "a", ["cable panel switchgear"]),
      indexPage("/b", "b", ["cable panel switchgear busduct"]),
      indexPage("/c", "c", ["cable panel"]),
    ];
    expect(bestMatch("busduct cable", p)?.page.path).toBe("/b");
  });

  it("splits ideas into gaps and planned demand, and leaves live matches out", () => {
    const rows = [row("ups battery", "/en", 0, 80, 40), row("mdb panel uae", "/en/switchgear/mdb", 3, 200, 6), row("schneider vs abb breaker", "/en/switchgear", 0, 30, 25), row("rare query", "/en", 0, 5, 50)];
    const ideas = findIdeas(rows, pages);
    expect(ideas.gaps.map((g) => g.query)).toEqual(["ups battery"]);
    expect(ideas.planned.map((g) => [g.query, g.match?.page.path])).toEqual([["schneider vs abb breaker", "#9"]]);
  });
});

describe("content calendar and weekly routine", () => {
  const paths = new Set(getRoutes({ includeScheduled: true }).map((r) => r.path));

  it("lists 12 topics whose links exist and whose slugs are git articles", () => {
    expect(calendar.map((c) => c.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    for (const c of calendar) {
      for (const l of c.links) expect(paths, `#${c.n} → ${l}`).toContain(l);
      if (c.slug) expect(allArticles.some((a) => a.slug === c.slug), `#${c.n} ${c.slug}`).toBe(true);
      // ⚠️ topics are only ever written as needsReview drafts.
      if (c.review && c.slug) expect(allArticles.find((a) => a.slug === c.slug)?.needsReview).toBe(true);
    }
  });

  it("schedules one article a week after the first four", () => {
    const dates = allArticles.filter((a) => !a.needsReview).map((a) => a.published).sort();
    const later = [...new Set(dates)].filter((d) => d > "2026-12-08");
    for (let i = 1; i < later.length; i++) expect((Date.parse(later[i]) - Date.parse(later[i - 1])) / 864e5).toBe(7);
  });

  it("derives each topic's status from the article and the date", () => {
    const plan = calendarPlan(new Date("2026-12-15T08:00:00Z"));
    const status = Object.fromEntries(plan.map((p) => [p.item.n, p.status]));
    expect(status).toMatchObject({ 1: "live", 4: "live", 5: "live", 6: "todo", 7: "scheduled", 8: "scheduled", 9: "todo", 12: "todo" });
  });

  it("re-ranks todo topics by search demand only after four weeks of data", () => {
    const plan = calendarPlan(new Date("2026-12-10T08:00:00Z"), {
      planned: [{ ...row("lszh cable", "", 0, 500, 30), match: { page: indexPage("#10", "x", [], { status: "planned" }), score: 1 } }],
    });
    expect(nextTopics(plan, 2)[0].item.n).toBe(6);
    expect(nextTopics(plan, 5)[0].item.n).toBe(10);
  });

  it("announces articles on their day and the day after only", () => {
    const now = new Date("2026-12-14T03:00:00Z"); // 07:00 in Dubai
    expect(goingLive(now).map((a) => a.slug)).toEqual([xlpeVsPvc.slug]);
    expect(goingLive(new Date("2026-12-16T03:00:00Z"))).toEqual([]);
    expect(articlePath(xlpeVsPvc.slug)).toBe("/news/xlpe-vs-pvc-armoured-cables");
  });

  it("states the insulation temperatures the table is built from", () => {
    for (const l of ["en", "ar"] as const) {
      const rows = xlpeVsPvc.content[l].sections.flatMap((s) => s.table?.rows ?? []);
      const nums = (r: string[]) => r.slice(1).map((c) => Number.parseInt(c, 10));
      expect(nums(rows[0])).toEqual([INSULATION.pvc.continuous, INSULATION.xlpe.continuous]);
      expect(nums(rows[1])).toEqual([INSULATION.pvc.shortCircuit, INSULATION.xlpe.shortCircuit]);
    }
  });
});

describe("report math", () => {
  const daily = Array.from({ length: 28 }, (_, i) => ({ day: addDays("2026-11-13", i), clicks: i < 14 ? 1 : 2, impressions: 100, ctr: 0, position: i < 14 ? 10 : 8 }));

  it("sums daily totals with impression-weighted position", () => {
    expect(sumDaily([{ day: "d", clicks: 1, impressions: 100, ctr: 0, position: 10 }, { day: "e", clicks: 3, impressions: 300, ctr: 0, position: 2 }])).toEqual({
      clicks: 4,
      impressions: 400,
      ctr: 0.01,
      position: 4,
      days: 2,
    });
  });

  it("compares the latest N days of search data with the N before", () => {
    expect(windows("2026-12-10", 14)).toEqual({ current: { start: "2026-11-27", end: "2026-12-10" }, previous: { start: "2026-11-13", end: "2026-11-26" } });
    const s = searchSummary(daily, 14)!;
    expect(s.current.end).toBe("2026-12-10");
    expect([s.now.clicks, s.before.clicks, s.now.position, s.before.position]).toEqual([28, 14, 8, 10]);
    expect(searchSummary([], 14)).toBeNull();
  });

  it("aggregates queries over pages and tracks their change", () => {
    const latest = [row("a", "/en/x", 5, 100, 4), row("a", "/en/y", 1, 100, 8), row("b", "/en/z", 2, 50, 3)];
    expect(byQuery(latest).find((r) => r.query === "a")).toMatchObject({ clicks: 6, impressions: 200, position: 6, page: "/en/x" });
    const top = topQueriesWithChange(latest, [row("a", "/en/x", 1, 80, 9)], 40);
    expect(top.map((t) => t.query)).toEqual(["a", "b"]);
    expect(top[0].before).toEqual({ clicks: 1, impressions: 80, position: 9 });
    expect(top[1].before).toBeUndefined();
  });

  it("splits leads into this period and the one before, by source", () => {
    const now = new Date("2026-12-10T08:00:00Z");
    const lead = (daysAgo: number, utm: Record<string, string> | null) => ({
      created_at: new Date(now.getTime() - daysAgo * 864e5).toISOString(),
      status: "new",
      form_type: "rfq",
      locale: "en",
      source_page: "/en/request-quote",
      utm,
      referrer: null,
    });
    const leads = [lead(1, { gclid: "x" }), lead(2, null), lead(13, { utm_source: "linkedin" }), lead(15, null), lead(40, null)];
    expect(splitPeriods(leads, 14, now).now).toHaveLength(3);
    const r = assembleReport({ days: 14, now, daily, leads, whatsapp: [], call: [] });
    expect([r.leads.now, r.leads.before]).toEqual([3, 1]);
    expect(r.leads.bySource).toEqual([["direct", 1], ["google ads", 1], ["linkedin", 1]]);
    expect(r.period).toEqual({ start: "2026-11-27", end: "2026-12-10" });
    expect(r.snapshot).toBeNull();
  });
});

describe("cron authorisation", () => {
  it("accepts only the exact bearer secret, and nothing when the secret is unset or short", () => {
    const secret = "s3cret-s3cret-s3cret";
    expect(cronAuthorized(`Bearer ${secret}`, secret)).toBe(true);
    expect(cronAuthorized(`Bearer ${secret}x`, secret)).toBe(false);
    expect(cronAuthorized(secret, secret)).toBe(false);
    expect(cronAuthorized(null, secret)).toBe(false);
    expect(cronAuthorized("Bearer ", "")).toBe(false);
    expect(cronAuthorized("Bearer short", "short")).toBe(false);
  });
});
