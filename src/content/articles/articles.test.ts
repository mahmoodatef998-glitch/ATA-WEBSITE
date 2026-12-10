import { describe, expect, it } from "vitest";
import { getRoutes } from "@/lib/routes";
import { Linker, MAX_AUTO, autoLinkMarkdown, explicitHrefs, plain } from "@/lib/autolink";
import { localizeLinks } from "@/lib/articles";
import { BREAKER_RATINGS, sizeCable, tabulatedRating, voltageDrop } from "@/lib/cable-calc";
import { families } from "../families";
import { allArticles, articleFor, articlePath, isLive, liveArticles, scheduledArticles, uaeToday } from ".";
import { ATS_ROWS } from "./ats-panel-sizing";
import { CABLE_EXAMPLE } from "./cable-sizing-uae";

const paths = new Set(getRoutes({ includeScheduled: true }).map((r) => r.path));
const L = ["en", "ar"] as const;

describe("articles", () => {
  it("have unique slugs, ISO dates and ≥4 existing related links", () => {
    expect(new Set(allArticles.map((a) => a.slug)).size).toBe(allArticles.length);
    for (const a of allArticles) {
      expect(a.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(a.related.length, a.slug).toBeGreaterThanOrEqual(4);
      for (const p of a.related) expect(paths, `${a.slug} → ${p}`).toContain(p);
    }
  });

  it("keep ⚠️ articles out until the owner's review is recorded", () => {
    const far = new Date("2100-01-01T00:00:00Z");
    for (const a of allArticles.filter((x) => x.needsReview && !x.reviewedOn)) expect(liveArticles(far)).not.toContain(a);
  });

  it("go live on their date in UAE time, not before", () => {
    const a = { ...allArticles[0], published: "2026-12-14", needsReview: false };
    expect(isLive(a, new Date("2026-12-13T19:59:59Z"))).toBe(false); // 23:59:59 in Dubai
    expect(isLive(a, new Date("2026-12-13T20:00:00Z"))).toBe(true); // 00:00 in Dubai
    expect(uaeToday(new Date("2026-12-13T20:00:00Z"))).toBe("2026-12-14");
    const now = new Date("2026-12-10T08:00:00Z");
    const live = liveArticles(now);
    const scheduled = scheduledArticles(now);
    for (const x of live) expect(x.published <= "2026-12-10").toBe(true);
    for (const x of scheduled) expect(x.published > "2026-12-10").toBe(true);
    expect(live.length + scheduled.length).toBe(allArticles.filter((x) => !x.needsReview || x.reviewedOn).length);
    expect(getRoutes({ now }).some((r) => scheduled.some((x) => r.path === articlePath(x.slug)))).toBe(false);
  });

  it("never link to an article that goes live later than themselves", () => {
    const bySlug = new Map(allArticles.map((a) => [articlePath(a.slug), a]));
    for (const a of allArticles) {
      const body = L.flatMap((l) => a.content[l].sections.flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.outro ?? [])]));
      for (const href of [...a.related, ...explicitHrefs(body)]) {
        const target = bySlug.get(href);
        if (target) expect(target.published <= a.published && (!target.needsReview || target.reviewedOn), `${a.slug} → ${href}`).toBeTruthy();
      }
    }
  });

  it("only link to pages that exist, and only from paragraphs, bullets and outros", () => {
    for (const a of allArticles) {
      for (const l of L) {
        const p = a.content[l];
        const body = p.sections.flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.outro ?? [])]);
        for (const href of explicitHrefs(body)) expect(paths, `${a.slug} ${l} → ${href}`).toContain(href);
        // Places rendered as plain text (or JSON-LD) must not carry link markup.
        const plainOnly = [p.meta.title, p.meta.description, p.h1, p.intro, p.summary, p.navLabel, ...p.sections.map((s) => s.heading), ...p.faqs.flatMap((f) => [f.q, f.a])];
        for (const s of p.sections) if (s.table) plainOnly.push(s.table.caption, ...s.table.head, ...s.table.rows.flat(), s.table.note ?? "");
        expect(plainOnly.filter((t) => t !== plain(t)), `${a.slug} ${l}`).toEqual([]);
      }
    }
  });

  it("give every product page exactly one article to link to", () => {
    for (const f of families) for (const e of f.entries) expect(articleFor(`${f.hub.path}/${e.slug}`, f.hub.path)).toBeDefined();
    expect(articleFor("/switchgear/mdb")?.slug).toBe("mdb-vs-smdb-vs-db");
    expect(articleFor("/switchgear/ats-panels")?.slug).toBe("ats-panel-sizing-for-generators");
  });
});

describe("article numbers match the formulas and the calculator", () => {
  const flc = (kva: number, v: number) => (kva * 1000) / (Math.sqrt(3) * v);
  const ATS_STEPS = [40, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000];

  it("ATS table: full-load current at 400/415 V and the next standard rating", () => {
    for (const [kva, at400, at415, ats] of ATS_ROWS) {
      expect(at400, `${kva} kVA @400`).toBe(Math.round(flc(kva, 400)));
      expect(at415, `${kva} kVA @415`).toBe(Math.round(flc(kva, 415)));
      expect(ats, `${kva} kVA ATS`).toBe(ATS_STEPS.find((r) => r >= flc(kva, 400)));
    }
    expect(Math.round(flc(500, 400))).toBe(722);
    expect(Math.round(flc(1000, 400))).toBe(1443);
    expect(flc(1, 400)).toBeCloseTo(1.443, 3);
    expect(flc(1, 415)).toBeCloseTo(1.391, 3);
  });

  it("cable worked example (60 kW, 80 m, tray, 50 °C, 4 circuits)", () => {
    const r = sizeCable(CABLE_EXAMPLE);
    if (!r.ok) throw new Error("example should size");
    expect(Math.round(r.designCurrent)).toBe(102);
    expect(r.breaker).toBe(125);
    expect(BREAKER_RATINGS).toContain(125);
    expect([r.ambientFactor, r.groupingFactor]).toEqual([0.82, 0.77]);
    expect(Math.round(r.requiredTabulated)).toBe(198);
    expect(tabulatedRating("cu", 3, "E", 50)).toBe(197);
    expect(tabulatedRating("cu", 3, "E", 70)).toBe(251);
    expect(r.size).toBe(70);
    expect(Math.round(r.capacity)).toBe(158);
    expect(r.vdVolts.toFixed(1)).toBe("4.7");
    expect(r.vdPct.toFixed(1)).toBe("1.2");
  });

  it("cable worked example at 300 m: voltage drop takes it to 95 mm²", () => {
    const vd70 = (voltageDrop("cu", 70, 3, sizeCableIb(), CABLE_EXAMPLE.longLengthM, CABLE_EXAMPLE.powerFactor) / 400) * 100;
    expect(vd70.toFixed(1)).toBe("4.4");
    const r = sizeCable({ ...CABLE_EXAMPLE, lengthM: CABLE_EXAMPLE.longLengthM });
    if (!r.ok) throw new Error("long run should size");
    expect([r.size, r.governedBy, r.vdPct.toFixed(1)]).toEqual([95, "voltage-drop", "3.3"]);
  });

  it("adiabatic example: 10 kA for 0.1 s on copper XLPE needs about 22 mm²", () => {
    expect(Math.round(Math.sqrt(10_000 ** 2 * 0.1) / 143)).toBe(22);
  });
});

function sizeCableIb() {
  const r = sizeCable(CABLE_EXAMPLE);
  if (!r.ok) throw new Error("example should size");
  return r.designCurrent;
}

describe("auto-linking", () => {
  it("links the first mention of each term, each target once, at most MAX_AUTO per article", () => {
    const linker = new Linker("en");
    const a = linker.segs("The MDB feeds each SMDB. Another MDB mention stays plain.");
    expect(a).toEqual(["The ", { text: "MDB", href: "/switchgear/mdb", auto: true }, " feeds each ", { text: "SMDB", href: "/switchgear/smdb", auto: true }, ". Another MDB mention stays plain."]);
    linker.segs("An MCC panel and an ATS panel and LSZH cable.");
    expect(linker.autoCount).toBe(MAX_AUTO);
  });

  it("does not link inside other words, the page itself or targets already linked", () => {
    const linker = new Linker("en", ["/switchgear/mdb"]);
    expect(linker.segs("SMDBs and MDB")).toEqual([{ text: "SMDBs", href: "/switchgear/smdb", auto: true }, " and MDB"]);
    // "distribution board" inside "main distribution board" is not the final-DB page.
    expect(new Linker("en", ["/switchgear/mdb"]).segs("a main distribution board")).toEqual(["a main distribution board"]);
    expect(new Linker("en").segs("Use the [calculator](/tools/cable-size-calculator).")).toEqual([
      "Use the ",
      { text: "calculator", href: "/tools/cable-size-calculator" },
      ".",
    ]);
  });

  it("matches Arabic terms on whole words", () => {
    const linker = new Linker("ar");
    expect(linker.segs("تغذي لوحة التوزيع الرئيسية اللوحات")).toEqual(["تغذي ", { text: "لوحة التوزيع الرئيسية", href: "/switchgear/mdb", auto: true }, " اللوحات"]);
    expect(new Linker("ar").segs("وMDB")).toEqual(["وMDB"]);
  });

  it("links markdown paragraphs but not headings, tables or code", () => {
    const md = "## MDB basics\n\n| MDB | x |\n\n```\nMDB\n```\n\nAn MDB and an [SMDB](/switchgear/smdb).";
    expect(autoLinkMarkdown(md, "en")).toBe("## MDB basics\n\n| MDB | x |\n\n```\nMDB\n```\n\nAn [MDB](/switchgear/mdb) and an [SMDB](/switchgear/smdb).");
  });

  it("prefixes site links with the locale", () => {
    expect(localizeLinks('<a href="/switchgear/mdb">x</a> <a href="/">h</a> <a href="/ar/contact">c</a> <a href="https://a.b/">e</a>', "ar")).toBe(
      '<a href="/ar/switchgear/mdb">x</a> <a href="/ar">h</a> <a href="/ar/contact">c</a> <a href="https://a.b/">e</a>',
    );
  });
});

describe("Arabic prefixes", () => {
  it("links a term with an attached و/ب/ل but keeps the prefix outside the link", () => {
    expect(new Linker("ar").segs("الحاسبة تدعم الطريقة C للكابلات المسلحة والكابل المسلح")).toEqual([
      "الحاسبة تدعم الطريقة C ",
      { text: "للكابلات المسلحة", href: "/cables/armoured-cables", auto: true },
      " والكابل المسلح",
    ]);
    expect(new Linker("ar").segs("يحمل ومفتاح التحويل التلقائي")).toEqual(["يحمل و", { text: "مفتاح التحويل التلقائي", href: "/switchgear/ats-panels", auto: true }]);
  });
});
