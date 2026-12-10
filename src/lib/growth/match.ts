/**
 * Which page answers a search query? Word overlap between the query and each page's title,
 * H1, menu label and summary, in English and Arabic, weighted by how rare each word is across
 * the site (so "armoured" counts for more than "cable"). A query with impressions but no page
 * that covers most of it is a content gap. Pure functions.
 */

const EN_STOP = new Set(
  "a an and are as at best buy by can cheap company companies cost costs dealer dealers do does for from get how i in is it me my near of on online or price prices rate rates shop supplier suppliers the to top vs versus what when where which who why with".split(" "),
);
const AR_STOP = new Set(
  "في من علي عن الي او و ما ماذا هو هي هل كيف لماذا مع بين افضل سعر اسعار تكلفه شركه شركات مورد موردين بيع شراء قرب قريب ارخص".split(" "),
);

/** Lower case, Arabic diacritics/tatweel removed, alef/ya/ta-marbuta forms unified, Arabic-Indic digits → ASCII. */
export function normalize(s: string): string {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    // "وamf" → "و amf": split where Arabic meets Latin letters or digits.
    .replace(/([\u0600-\u06FF])(?=[a-z0-9])|([a-z0-9])(?=[\u0600-\u06FF])/g, "$1$2 ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const AR = /[؀-ۿ]/;

/** Light stemming: English plurals; Arabic article/conjunction prefixes and common suffixes. */
export function stem(w: string): string {
  if (AR.test(w)) {
    let s = w;
    for (const p of ["وال", "بال", "كال", "فال", "لل", "ال"]) {
      if (s.startsWith(p) && s.length - p.length >= 2) {
        s = s.slice(p.length);
        break;
      }
    }
    for (const suf of ["ات", "ون", "ين", "ها", "ه", "ي"]) {
      if (s.endsWith(suf) && s.length - suf.length >= 3) {
        s = s.slice(0, -suf.length);
        break;
      }
    }
    return s;
  }
  if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

/**
 * Content words of a text. `expand` (page side) also adds each Arabic word without a leading
 * "و" (and): "ولوحات" → "لوح" as well, since a page should match "لوحات" either way.
 */
export function tokens(s: string, expand = false): string[] {
  const words = normalize(s)
    .split(" ")
    // Bare numbers ("500", "1000") are ratings, not topics.
    .filter((w) => w && !EN_STOP.has(w) && !AR_STOP.has(w) && w.length > 1 && !/^\d+$/.test(w));
  const out = words.map(stem);
  if (expand) for (const w of words) if (w.startsWith("و") && w.length >= 4 && AR.test(w)) out.push(stem(w.slice(1)));
  return [...new Set(out)];
}

/** Same word, or one is a prefix of the other (armour/armoured, كهرباي/كهربايي) when the shorter has ≥5 letters. */
const same = (a: string, b: string) => a === b || (Math.min(a.length, b.length) >= 5 && (a.startsWith(b) || b.startsWith(a)));

const has = (page: Set<string>, q: string) => page.has(q) || [...page].some((w) => same(q, w));

/** Share of the query's words found in the page's words (0–1), each word weighted by `weight`. */
export function coverage(query: string[], page: Set<string>, weight: (q: string) => number = () => 1): number {
  const total = query.reduce((s, q) => s + weight(q), 0);
  return total ? query.filter((q) => has(page, q)).reduce((s, q) => s + weight(q), 0) / total : 0;
}

export type IndexedPage = { path: string; label: string; words: Set<string>; status: "live" | "scheduled" | "planned"; priority: number; hub: boolean };

export function indexPage(
  path: string,
  label: string,
  texts: string[],
  opts: { status?: IndexedPage["status"]; priority?: number; hub?: boolean } = {},
): IndexedPage {
  return { path, label, words: new Set(texts.flatMap((t) => tokens(t, true))), status: opts.status ?? "live", priority: opts.priority ?? 0.5, hub: opts.hub ?? false };
}

/** A page covering at least this share of the query (rarity-weighted) answers it. */
export const MATCH_AT = 0.67;

export type Match = { page: IndexedPage; score: number };

const RANK = { live: 0, scheduled: 1, planned: 2 } as const;

export function bestMatch(query: string, pages: IndexedPage[]): Match | null {
  const q = tokens(query);
  if (!q.length || !pages.length) return null;
  // Inverse document frequency: a word on every page tells little about which page fits.
  const idf = new Map(q.map((t) => [t, Math.log(1 + pages.length / (1 + pages.filter((p) => has(p.words, t)).length))]));
  let best: Match | null = null;
  for (const page of pages) {
    const score = Math.round(coverage(q, page.words, (t) => idf.get(t)!) * 1000) / 1000;
    if (score === 0) continue;
    // Ties: live before scheduled before planned; a specific page before a hub (hubs repeat their
    // children's words); then the more important page (sitemap priority); then the narrower one.
    const tie = (x: IndexedPage, y: IndexedPage) =>
      RANK[x.status] - RANK[y.status] || Number(x.hub) - Number(y.hub) || y.priority - x.priority || x.words.size - y.words.size;
    const better = !best || score > best.score || (score === best.score && tie(page, best.page) < 0);
    if (better) best = { page, score };
  }
  return best;
}
