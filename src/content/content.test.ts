import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { datasheetPath, gensets, warrantyText } from "@/lib/gensets";
import { site } from "@/lib/site";
import { getRoutes } from "@/lib/routes";
import { pageText } from "@/lib/page-text";
import { families, standalones, familyByKey } from "./families";
import { allArticles } from "./articles";
import type { TopicPage } from "./types";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const paths = new Set(getRoutes().map((r) => r.path));

/** Claims about ATA itself that site.ts does not support (CLAUDE.md). Third-party uses
 *  such as "manufacturer's datasheets" or a client's "factory" are allowed. */
const banned: RegExp[] = [
  /\bwe (?:manufacture|fabricate|build panels in our)\b/i,
  /\bour (?:factory|workshop|warehouse|stock)\b/i,
  /\b(?:in|ready|from) stock\b/i,
  /\bauthori[sz]ed (?:dealer|distributor|partner|reseller)\b/i,
  /\bofficial (?:dealer|distributor|partner)\b/i,
  /\bISO[ -]?certified\b/i,
  /\bguarantee[sd]?\b/i,
  /وكيل معتمد|موزع معتمد|من المخزون|متوفر في المخزون|مصنعنا|مستودعنا|نصنّع|نصنع|كفالة/,
];

/** Warranty wording is owner-approved for generating sets only, and only as site.gensets.warranty states it. */
const warrantyWords = /\bwarrant(?:y|ies)\b|فترة ضمان|ضمان لمدة|ضماناً/i;

const allPages: { where: string; page: TopicPage }[] = [
  ...families.flatMap((f) => [
    ...(["en", "ar"] as const).map((l) => ({ where: `${f.hub.path} ${l}`, page: f.hub.content[l] })),
    ...f.entries.flatMap((e) =>
      (["en", "ar"] as const).map((l) => ({ where: `${f.hub.path}/${e.slug} ${l}`, page: e.content[l] })),
    ),
  ]),
  ...standalones.flatMap((s) => (["en", "ar"] as const).map((l) => ({ where: `${s.path} ${l}`, page: s.content[l] }))),
  ...allArticles.flatMap((a) => (["en", "ar"] as const).map((l) => ({ where: `/news/${a.slug} ${l}`, page: a.content[l] }))),
];

describe("content integrity", () => {
  it("has one brand page per site.brands entry, with matching slug and brand", () => {
    // Engine brands live in the generators family (/generators/cummins …), the rest under /brands.
    const pages = [...familyByKey("brands").entries, ...familyByKey("generators").entries];
    expect(pages.map((p) => p.brands[0]).sort()).toEqual([...site.brands].sort());
    for (const p of pages) expect(p.slug).toBe(slugify(p.brands[0]));
  });

  it("has a generated ATA datasheet for every generator model (npm run datasheets)", () => {
    const missing = gensets.filter((g) => !existsSync(join(process.cwd(), "public", datasheetPath(g))));
    expect(missing.map((g) => g.code)).toEqual([]);
  });

  it("lists only brands from site.brands on any page", () => {
    const known = new Set<string>(site.brands);
    const used = [...families.flatMap((f) => f.entries.flatMap((e) => e.brands)), ...standalones.flatMap((s) => s.brands)];
    expect(used.filter((b) => !known.has(b))).toEqual([]);
  });

  it("links siblings and related paths that exist, never to itself", () => {
    for (const f of families) {
      const slugs = new Set(f.entries.map((e) => e.slug));
      expect(slugs.size).toBe(f.entries.length);
      for (const p of f.hubRelated) expect(paths, `${f.hub.path} → ${p}`).toContain(p);
      for (const e of f.entries) {
        const self = `${f.hub.path}/${e.slug}`;
        for (const s of e.siblings) {
          expect(slugs, `${self} sibling ${s}`).toContain(s);
          expect(s).not.toBe(e.slug);
        }
        for (const p of e.related ?? []) {
          expect(paths, `${self} → ${p}`).toContain(p);
          expect(p).not.toBe(self);
        }
      }
    }
    for (const s of standalones) for (const p of s.related) expect(paths, `${s.path} → ${p}`).toContain(p);
  });

  it("makes no unsupported claims about ATA", () => {
    const hits = allPages.flatMap(({ where, page }) => {
      const text = [page.meta.title, page.meta.description, page.summary, pageText(page)].join(" ");
      const l = where.endsWith(" ar") ? "ar" : "en";
      const warranty = warrantyWords.test(text) && (!where.startsWith("/generators") || !text.includes(warrantyText(l)));
      return [...banned.filter((re) => re.test(text)).map((re) => `${where}: ${re}`), ...(warranty ? [`${where}: warranty wording`] : [])];
    });
    expect(hits).toEqual([]);
  });

  it("has 3–7 FAQs and a single-line intro on every long-form page", () => {
    for (const { where, page } of allPages) {
      expect(page.faqs.length, where).toBeGreaterThanOrEqual(3);
      expect(page.faqs.length, where).toBeLessThanOrEqual(7);
      expect(page.intro.length, where).toBeGreaterThan(40);
    }
  });
});
