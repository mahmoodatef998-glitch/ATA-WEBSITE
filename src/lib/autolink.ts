/**
 * Internal linking for articles: explicit `[label](/path)` links in the copy, plus the first
 * mention of a key term linked to its page, at most MAX_AUTO per article, each target once.
 * Pure functions so the rules are unit-tested; rendering lives in RichText.tsx.
 */
import type { Locale } from "@/i18n/routing";

export const MAX_AUTO = 3;

export type Seg = string | { text: string; href: string; auto?: true };

/** Whole-word match that works for Latin and Arabic script (no \b for Arabic). */
const word = (pattern: string, flags = "") =>
  new RegExp(
    `(?<![\\p{L}\\p{N}-])(?:${pattern})(?![\\p{L}\\p{N}-])`,
    `u${flags}`,
  );

/** Arabic: also matches after an attached و / ب / ف / ل (the prefix stays outside the link). */
const wordAr = (pattern: string) => new RegExp(`(?<=(?:^|[^\\p{L}\\p{N}-])[وبفل]?)(?:${pattern})(?![\\p{L}\\p{N}-])`, "u");

type Term = { re: RegExp; href: string };

const SHARED: Term[] = [
  { re: word("SMDBs?"), href: "/switchgear/smdb" },
  { re: word("MDBs?"), href: "/switchgear/mdb" },
  { re: word("MCCs?"), href: "/switchgear/mcc" },
  { re: word("AMF panels?"), href: "/switchgear/amf-panels" },
  { re: word("APFC"), href: "/switchgear/capacitor-banks-apfc" },
  { re: word("LSZH"), href: "/cables/fire-resistant-lszh-cables" },
];

export const TERMS: Record<Locale, Term[]> = {
  en: [
    ...SHARED,
    { re: word("main distribution boards?", "i"), href: "/switchgear/mdb" },
    {
      re: word("sub-main distribution boards?", "i"),
      href: "/switchgear/smdb",
    },
    { re: word("ATS panels?|automatic transfer switch(?:es)?", "i"), href: "/switchgear/ats-panels" },
    // Not the "distribution board" inside "main / sub-main distribution board".
    {
      re: word("(?<!main )(?:final )?distribution boards?", "i"),
      href: "/switchgear/distribution-boards",
    },
    {
      re: word("synchroni[sz]ing panels?"),
      href: "/switchgear/synchronizing-panels",
    },
    { re: word("(?:multicore )?armoured (?:XLPE )?cables?", "i"), href: "/cables/armoured-cables" },
    { re: word("fire-resistant cables?", "i"), href: "/cables/fire-resistant-lszh-cables" },
    { re: word("LV (?:power )?cables?"), href: "/cables/lv-power-cables" },
    { re: word("cable size calculator"), href: "/tools/cable-size-calculator" },
    { re: word("panel RFQ builder"), href: "/tools/panel-rfq-builder" },
  ],
  ar: [
    ...SHARED,
    {
      re: wordAr("لوحات التوزيع الرئيسية|لوحة التوزيع الرئيسية"),
      href: "/switchgear/mdb",
    },
    {
      re: wordAr("لوحات التوزيع الفرعية|لوحة التوزيع الفرعية"),
      href: "/switchgear/smdb",
    },
    { re: wordAr("لوحات ATS|لوحة ATS|مفتاح التحويل التلقائي|مفتاح تحويل تلقائي"), href: "/switchgear/ats-panels" },
    { re: wordAr("لوحات AMF|لوحة AMF"), href: "/switchgear/amf-panels" },
    {
      re: wordAr("لوحات التوزيع النهائية|لوحة التوزيع النهائية"),
      href: "/switchgear/distribution-boards",
    },
    {
      re: wordAr("لوحات التزامن|لوحة التزامن"),
      href: "/switchgear/synchronizing-panels",
    },
    {
      re: wordAr("الكابلات المسلحة|للكابلات المسلحة|كابلات مسلحة|كابل مسلح|الكابل المسلح|كابل نحاسي مسلح"),
      href: "/cables/armoured-cables",
    },
    { re: wordAr("كابلات مقاومة للحريق|الكابلات المقاومة للحريق"), href: "/cables/fire-resistant-lszh-cables" },
    { re: wordAr("كابلات القوى منخفضة الجهد|كابلات الجهد المنخفض"), href: "/cables/lv-power-cables" },
    { re: wordAr("حاسبة مقاس الكابل"), href: "/tools/cable-size-calculator" },
    { re: wordAr("منشئ طلب عرض سعر اللوحة"), href: "/tools/panel-rfq-builder" },
  ],
};

const EXPLICIT = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Hrefs of the explicit links in a set of texts. */
export const explicitHrefs = (texts: string[]) =>
  texts.flatMap((t) => [...t.matchAll(EXPLICIT)].map((m) => m[2]));

/** Strips `[label](href)` to `label` (for word counts, meta and JSON-LD). */
export const plain = (text: string) => text.replace(EXPLICIT, "$1");

export class Linker {
  private used: Set<string>;
  private count = 0;

  /** `taken`: hrefs already linked elsewhere on the page (explicit links, the page itself). */
  constructor(
    private locale: Locale,
    taken: string[] = [],
    private max = MAX_AUTO,
  ) {
    this.used = new Set(taken);
  }

  get autoCount() {
    return this.count;
  }

  /** Splits a text into plain strings, its explicit links and up to the remaining auto links. */
  segs(text: string): Seg[] {
    const out: Seg[] = [];
    let last = 0;
    for (const m of text.matchAll(EXPLICIT)) {
      out.push(...this.auto(text.slice(last, m.index)));
      out.push({ text: m[1], href: m[2] });
      last = m.index! + m[0].length;
    }
    out.push(...this.auto(text.slice(last)));
    return out.filter((s) => s !== "");
  }

  private auto(text: string): Seg[] {
    const out: Seg[] = [];
    let rest = text;
    while (rest && this.count < this.max) {
      let best: { i: number; len: number; href: string } | null = null;
      for (const t of TERMS[this.locale]) {
        if (this.used.has(t.href)) continue;
        const m = t.re.exec(rest);
        if (m && (!best || m.index < best.i))
          best = { i: m.index, len: m[0].length, href: t.href };
      }
      if (!best) break;
      out.push(rest.slice(0, best.i), {
        text: rest.slice(best.i, best.i + best.len),
        href: best.href,
        auto: true,
      });
      this.used.add(best.href);
      this.count++;
      rest = rest.slice(best.i + best.len);
    }
    out.push(rest);
    return out;
  }
}

/** Markdown version for staff-written (Supabase) articles: links terms in paragraph and list lines only. */
export function autoLinkMarkdown(
  md: string,
  locale: Locale,
  taken: string[] = [],
): string {
  const linker = new Linker(locale, [...taken, ...explicitHrefs([md])]);
  let fenced = false;
  return md
    .split("\n")
    .map((line) => {
      if (/^\s*```/.test(line)) fenced = !fenced;
      if (fenced || /^\s*(#|\||>|```|---)/.test(line) || !line.trim())
        return line;
      return linker
        .segs(line)
        .map((s) => (typeof s === "string" ? s : `[${s.text}](${s.href})`))
        .join("");
    })
    .join("\n");
}
