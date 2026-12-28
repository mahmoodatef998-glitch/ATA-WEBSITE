import type { Locale } from "@/i18n/routing";
import type { L } from "@/content/types";
import { families, familyByKey, standalones } from "@/content/families";
import { allArticles, articlePath } from "@/content/articles";
import { gensetByPath } from "@/lib/gensets";
import { modelSummary } from "@/content/gensets/copy";

export type NavLink = { href: string; label: string };

const childLinks = (key: Parameters<typeof familyByKey>[0]) => (l: Locale): NavLink[] => {
  const f = familyByKey(key);
  return f.entries.map((e) => ({ href: `${f.hub.path}/${e.slug}`, label: e.content[l].navLabel }));
};

export const generatorLinks = childLinks("generators");
export const switchgearLinks = childLinks("switchgear");
export const cableLinks = childLinks("cables");
export const industryLinks = childLinks("industries");
export const locationLinks = childLinks("locations");
export const brandLinks = childLinks("brands");

/** Labels for fixed pages that have no content file. */
const FIXED: Record<string, L> = {
  "/": { en: "Home", ar: "الرئيسية" },
  "/request-quote": { en: "Request a quote", ar: "اطلب عرض سعر" },
  "/contact": { en: "Contact ATA", ar: "تواصل مع ATA" },
  "/about": { en: "About ATA", ar: "من نحن" },
  "/news": { en: "Articles", ar: "المقالات" },
  "/tools/cable-size-calculator": { en: "Cable size calculator", ar: "حاسبة مقاس الكابل" },
  "/tools/panel-rfq-builder": { en: "Panel RFQ builder", ar: "منشئ طلب عرض سعر اللوحة" },
  "/privacy": { en: "Privacy notice", ar: "إشعار الخصوصية" },
  "/terms": { en: "Terms of use", ar: "شروط الاستخدام" },
};

/** Menu label of any page: hubs and children from their content files, fixed pages from FIXED. Throws on unknown paths. */
export function labelFor(path: string, l: Locale): string {
  if (FIXED[path]) return FIXED[path][l];
  const s = standalones.find((x) => x.path === path);
  if (s) return s.content[l].navLabel;
  const a = allArticles.find((x) => articlePath(x.slug) === path);
  if (a) return a.content[l].navLabel;
  const g = gensetByPath(path);
  if (g) return g.code;
  for (const f of families) {
    if (f.hub.path === path) return f.hub.content[l].navLabel;
    const e = f.entries.find((x) => `${f.hub.path}/${x.slug}` === path);
    if (e) return e.content[l].navLabel;
  }
  throw new Error(`labelFor: unknown path ${path}`);
}

/** Summary line for related-link cards, when the page has one. */
export function summaryFor(path: string, l: Locale): string | undefined {
  const s = standalones.find((x) => x.path === path);
  if (s) return s.content[l].summary;
  const a = allArticles.find((x) => articlePath(x.slug) === path);
  if (a) return a.content[l].summary;
  const g = gensetByPath(path);
  if (g) return modelSummary(g, l);
  for (const f of families) {
    if (f.hub.path === path) return f.hub.content[l].summary;
    const e = f.entries.find((x) => `${f.hub.path}/${x.slug}` === path);
    if (e) return e.content[l].summary;
  }
  return undefined;
}

export const topicLabel = labelFor;
