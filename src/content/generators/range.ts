/**
 * Range sections built from the model data (src/content/gensets), so counts and kVA spans on the generator
 * pages always match the models that are actually listed.
 */
import type { Locale } from "@/i18n/routing";
import type { Section } from "../types";
import { TITLE_MAX } from "@/lib/seo";
import { ENGINE_FAMILIES, familyInfo, familyModels, fmt, gensets, rangeOf, warrantyText, type EngineFamily } from "@/lib/gensets";

const t = (l: Locale, en: string, ar: string) => (l === "en" ? en : ar);

const BANDS = [
  { min: 0, max: 50, en: "Under 50 kVA", ar: "أقل من 50 ك.ف.أ" },
  { min: 50, max: 150, en: "50–149 kVA", ar: "من 50 إلى 149 ك.ف.أ" },
  { min: 150, max: 500, en: "150–499 kVA", ar: "من 150 إلى 499 ك.ف.أ" },
  { min: 500, max: 1000, en: "500–999 kVA", ar: "من 500 إلى 999 ك.ف.أ" },
  { min: 1000, max: Infinity, en: "1,000 kVA and above", ar: "1,000 ك.ف.أ فأكثر" },
];

const span = (min: number, max: number) => `${fmt(min)}–${fmt(max)}`;

/** Page title of an engine-family page, e.g. "Cummins Diesel Generators UAE: ATA-C Range 26–2,290 kVA". */
export function familyTitle(k: EngineFamily, l: Locale) {
  const { brand, letter } = familyInfo(k);
  const r = rangeOf(k);
  if (l === "en") return `${brand} Diesel Generators UAE: ATA-${letter} Range ${span(r.min, r.max)} kVA`;
  const long = `مولدات ${brand} في الإمارات: فئة ATA-${letter} من ${fmt(r.min)} إلى ${fmt(r.max)} ك.ف.أ`;
  return long.length <= TITLE_MAX ? long : `مولدات ${brand} في الإمارات: فئة ATA-${letter} ${span(r.min, r.max)} ك.ف.أ`;
}

/** First section of an engine-family page: what the range covers, by size band. */
export function familyRangeSection(k: EngineFamily, l: Locale): Section {
  const { brand, letter } = familyInfo(k);
  const list = familyModels(k);
  const r = rangeOf(k);
  const first = list[0];
  const last = list[list.length - 1];
  const suffixed = list.some((g) => /[A-Z]$/.test(g.code));
  const rows = BANDS.map((b) => {
    const m = list.filter((g) => g.prime.kva >= b.min && g.prime.kva < b.max);
    if (!m.length) return null;
    const engines = [...new Set(m.map((g) => g.engine.model))];
    return [b[l], String(m.length), m.length === 1 ? m[0].code : `${m[0].code} – ${m[m.length - 1].code}`, engines.join(", ")];
  }).filter((x): x is string[] => x !== null);
  return {
    heading: t(l, `The ATA-${letter} range`, `فئة ATA-${letter}`),
    paragraphs: [
      t(
        l,
        `The ATA-${letter} range has ${r.count} diesel generating sets on ${brand} engines, from ${first.code} (${fmt(r.min)} kVA prime) to ${last.code} (${fmt(r.max)} kVA prime). The number in each code is the prime rating in kVA, so ATA-${letter}${first.prime.kva} is a ${fmt(first.prime.kva)} kVA prime set${suffixed ? `; a letter after the number marks a second engine option at the same rating` : ""}. Each model has its own page with standby and prime ratings, the engine and alternator, fuel consumption, dimensions and weight, and an ATA datasheet in PDF.`,
        `تضم فئة ATA-${letter} عدد ${r.count} مجموعة توليد ديزل بمحركات ${brand}، من ${first.code} (${fmt(r.min)} ك.ف.أ أساسي) إلى ${last.code} (${fmt(r.max)} ك.ف.أ أساسي). والرقم في رمز الطراز هو القدرة الأساسية بالكيلوفولت أمبير، فالطراز ATA-${letter}${first.prime.kva} مجموعة بقدرة أساسية ${fmt(first.prime.kva)} ك.ف.أ${suffixed ? `، والحرف بعد الرقم يدل على خيار محرك ثانٍ بالقدرة نفسها` : ""}. ولكل طراز صفحة خاصة تعرض القدرتين الاحتياطية والأساسية والمحرك والمولّد الكهربائي واستهلاك الوقود والأبعاد والوزن، مع نشرة بيانات ATA بصيغة PDF.`,
      ),
      t(
        l,
        `Every ATA generating set carries a warranty of ${warrantyText(l)}. The table groups the range by prime rating; pick a size band, then open the model list below to compare sets side by side.`,
        `تحمل كل مجموعة توليد من ATA ضماناً لمدة ${warrantyText(l)}. ويجمع الجدول الفئة حسب القدرة الأساسية؛ اختر نطاق القدرة ثم افتح قائمة الطرازات أدناه للمقارنة بين المجموعات.`,
      ),
    ],
    table: {
      caption: t(l, `ATA-${letter} sets by prime rating`, `مجموعات ATA-${letter} حسب القدرة الأساسية`),
      head: t(l, "Prime rating|Models|Codes|Engines", "القدرة الأساسية|عدد الطرازات|الرموز|المحركات").split("|"),
      rows,
      note: t(l, `Ratings at 400/230 V, 50 Hz, 0.8 pf unless the model page says otherwise. ${brand} is a trademark of its owner.`, `القدرات على 400/230 فولت و50 هرتز ومعامل قدرة 0.8 ما لم تذكر صفحة الطراز غير ذلك. ${brand} علامة تجارية مملوكة لصاحبها.`),
    },
  };
}

/** Section on the generators hub: the whole range by engine family. */
export function hubRangeSection(l: Locale): Section {
  const r = rangeOf();
  return {
    heading: t(l, "The ATA generator range", "فئات مولدات ATA"),
    paragraphs: [
      t(
        l,
        `ATA lists ${r.count} diesel generating sets under its own model codes, from ${fmt(r.min)} to ${fmt(r.max)} kVA prime, on five engine families. The letter in the code names the engine (C for Cummins, P for Perkins, L for Lister Petter, B for Baudouin, K for Kubota) and the number is the prime rating in kVA. Every model page carries a downloadable ATA datasheet, and every set comes with a warranty of ${warrantyText(l)}.`,
        `تعرض ATA عدد ${r.count} مجموعة توليد ديزل برموز طرازاتها الخاصة، من ${fmt(r.min)} إلى ${fmt(r.max)} ك.ف.أ أساسي، على خمس عائلات من المحركات. ويدل الحرف في الرمز على المحرك (C لـ Cummins وP لـ Perkins وL لـ Lister Petter وB لـ Baudouin وK لـ Kubota)، والرقم هو القدرة الأساسية بالكيلوفولت أمبير. وفي كل صفحة طراز نشرة بيانات ATA قابلة للتنزيل، وتأتي كل مجموعة بضمان لمدة ${warrantyText(l)}.`,
      ),
    ],
    table: {
      caption: t(l, "ATA generating sets by engine family", "مجموعات توليد ATA حسب عائلة المحرك"),
      head: t(l, "Engine|Codes|Models|Prime rating", "المحرك|الرموز|عدد الطرازات|القدرة الأساسية").split("|"),
      rows: ENGINE_FAMILIES.map((f) => {
        const fr = rangeOf(f.key);
        return [f.brand, `ATA-${f.letter}`, String(fr.count), `${span(fr.min, fr.max)} kVA`];
      }),
      note: t(l, "Brands we supply. All trademarks belong to their respective owners.", "علامات تجارية نوردها. جميع العلامات التجارية مملوكة لأصحابها."),
    },
  };
}

export const gensetCount = gensets.length;
