/**
 * ATA generating set range: lookups, paths and the spec rows shared by the model pages and the PDF datasheets.
 * All figures come from src/content/gensets; anything missing there is shown as "on request", never estimated.
 */
import type { Locale } from "@/i18n/routing";
import type { L } from "@/content/types";
import type { Aspiration, Dim, EngineFamily, Genset, GensetDetail } from "@/content/gensets/types";
import { gensets } from "@/content/gensets/models";
import detailsJson from "@/content/gensets/details.json";
import { site } from "@/lib/site";

export { gensets };
export type { EngineFamily, Genset };

const details = detailsJson as unknown as Record<string, GensetDetail>;

export const GENERATORS_PATH = "/generators";

export type EngineFamilyInfo = { key: EngineFamily; brand: string; letter: string };

/** Order = order on the hub, in menus and in the range finder. */
export const ENGINE_FAMILIES: EngineFamilyInfo[] = [
  { key: "cummins", brand: "Cummins", letter: "C" },
  { key: "perkins", brand: "Perkins", letter: "P" },
  { key: "lister-petter", brand: "Lister Petter", letter: "L" },
  { key: "baudouin", brand: "Baudouin", letter: "B" },
  { key: "kubota", brand: "Kubota", letter: "K" },
];

export const familyInfo = (k: EngineFamily) => ENGINE_FAMILIES.find((f) => f.key === k)!;
export const isEngineFamily = (s: string): s is EngineFamily => ENGINE_FAMILIES.some((f) => f.key === s);
export const familyModels = (k: EngineFamily) => gensets.filter((g) => g.family === k);
export const gensetBySlug = (slug: string) => gensets.find((g) => g.slug === slug);
export const familyPath = (k: EngineFamily) => `${GENERATORS_PATH}/${k}`;
export const modelPath = (g: Genset) => `${familyPath(g.family)}/${g.slug}`;
/** Static PDF built by `npm run datasheets` (English). */
export const datasheetPath = (g: Genset) => `/datasheets/${g.code}.pdf`;
export const detailOf = (g: Genset): GensetDetail | undefined => details[g.code];
export const gensetByPath = (path: string) => gensets.find((g) => modelPath(g) === path);

/** Prime kVA span and model count of the whole range or one engine family. */
export function rangeOf(k?: EngineFamily) {
  const list = k ? familyModels(k) : gensets;
  const kva = list.map((g) => g.prime.kva);
  return { count: list.length, min: Math.min(...kva), max: Math.max(...kva) };
}

/** Same family, closest prime rating first. */
export function nearestModels(g: Genset, n: number) {
  return familyModels(g.family)
    .filter((x) => x.slug !== g.slug)
    .sort((a, b) => Math.abs(a.prime.kva - g.prime.kva) - Math.abs(b.prime.kva - g.prime.kva))
    .slice(0, n)
    .sort((a, b) => a.prime.kva - b.prime.kva);
}

/** Full-load current at 400 V three-phase, A. */
export const amps400 = (kva: number) => Math.round((kva * 1000) / (Math.sqrt(3) * 400));

/** Standard changeover / breaker frame sizes, A. */
const FRAMES = [63, 100, 125, 160, 250, 400, 630, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000, 6300];

/** Smallest standard changeover frame that carries the set's standby current at 400 V (50 Hz sets only). */
export function changeoverFrame(g: Genset): number | null {
  if (g.hz !== 50) return null;
  const a = amps400(g.standby.kva);
  return FRAMES.find((f) => f >= a) ?? null;
}

export const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 1 });

const t = (l: Locale, en: string, ar: string) => (l === "en" ? en : ar);

const ASPIRATION: Record<Aspiration, L> = {
  na: { en: "Naturally aspirated", ar: "سحب هواء طبيعي" },
  turbo: { en: "Turbocharged", ar: "بشاحن توربيني" },
  "turbo-ac": { en: "Turbocharged and aftercooled", ar: "بشاحن توربيني مع تبريد لاحق للهواء" },
  "turbo-aa": { en: "Turbocharged, air-to-air charge cooling", ar: "بشاحن توربيني وتبريد هواء الشحن (هواء إلى هواء)" },
  "twin-turbo-aa": { en: "Twin turbochargers, air-to-air charge cooling", ar: "بشاحنين توربينيين وتبريد هواء الشحن (هواء إلى هواء)" },
  "turbo-water": { en: "Turbocharged, water-cooled charge air", ar: "بشاحن توربيني وتبريد مائي لهواء الشحن" },
};

export const BREAKER: Record<NonNullable<Genset["breaker"]>, L> = {
  "ls-mccb": { en: "3-pole LS moulded-case circuit breaker (MCCB)", ar: "قاطع LS بغلاف مقولب (MCCB) ثلاثي الأقطاب" },
  ls: { en: "LS output circuit breaker", ar: "قاطع خرج من LS" },
  "schneider-acb": { en: "Schneider Electric air circuit breaker (ACB)", ar: "قاطع هوائي (ACB) من شنايدر إلكتريك" },
};

export const ON_REQUEST: L = { en: "On request", ar: "عند الطلب" };

const dims = (d: Dim) => (d.l && d.w && d.h ? `${fmt(d.l)} × ${fmt(d.w)} × ${fmt(d.h)} mm` : null);

export type SpecRow = [label: string, value: string];
export type SpecGroup = { id: string; title: string; rows: SpecRow[] };

/** "150 kVA prime / 165 kVA standby": the code follows the prime rating, so it comes first. */
export function ratingLine(g: Genset, l: Locale) {
  return t(l, `${fmt(g.prime.kva)} kVA prime / ${fmt(g.standby.kva)} kVA standby`, `${fmt(g.prime.kva)} ك.ف.أ أساسي / ${fmt(g.standby.kva)} ك.ف.أ احتياطي`);
}

export function alternatorText(g: Genset, l: Locale) {
  const opts = [g.alternator.leroySomer && `Leroy-Somer ${g.alternator.leroySomer}`, g.alternator.stamford && `Stamford ${g.alternator.stamford}`].filter(Boolean);
  if (opts.length) return opts.join(t(l, " or ", " أو "));
  return t(l, "Brushless, self-excited; make and frame confirmed on the quotation", "بدون فرش وذاتي الإثارة؛ تُحدَّد الماركة والإطار في عرض السعر");
}

export function hz60Text(g: Genset, l: Locale) {
  if (g.hz === 60) return t(l, "This set is rated at 60 Hz / 1800 rpm", "هذه المجموعة مصنّفة على 60 هرتز / 1800 دورة في الدقيقة");
  if (g.hz60 === "50-only") return t(l, "50 Hz only (the engine maker rates this engine at 1500 rpm)", "50 هرتز فقط (صانع المحرك يصنّفه على 1500 دورة في الدقيقة)");
  if (g.hz60) {
    const v = g.hz60.volts ? ` (${g.hz60.volts} V)` : "";
    return t(l, `${fmt(g.hz60.prime.kva)} kVA prime / ${fmt(g.hz60.standby.kva)} kVA standby at 1800 rpm${v}`, `${fmt(g.hz60.prime.kva)} ك.ف.أ أساسي / ${fmt(g.hz60.standby.kva)} ك.ف.أ احتياطي على 1800 دورة${v}`);
  }
  return ON_REQUEST[l];
}

/** The spec tables of a model page and its datasheet, in one order. Rows without data are dropped, not guessed. */
export function specGroups(g: Genset, l: Locale): SpecGroup[] {
  const brand = familyInfo(g.family).brand;
  const e = g.engine;
  const n = (v: number | null | undefined, unit: string) => (v == null ? null : `${fmt(v)} ${unit}`);
  const rows = (r: [string, string | null][]): SpecRow[] => r.filter((x): x is SpecRow => x[1] !== null);
  const fuel = g.fuelLph;
  const groups: SpecGroup[] = [
    {
      id: "ratings",
      title: t(l, "Output ratings", "القدرات"),
      rows: rows([
        [t(l, "Prime power (PRP)", "القدرة الأساسية (PRP)"), `${fmt(g.prime.kva)} kVA / ${fmt(g.prime.kw)} kWe`],
        [t(l, "Standby power (ESP)", "القدرة الاحتياطية (ESP)"), `${fmt(g.standby.kva)} kVA / ${fmt(g.standby.kw)} kWe`],
        [t(l, "Frequency / speed", "التردد / السرعة"), g.hz === 50 ? "50 Hz / 1500 rpm" : "60 Hz / 1800 rpm"],
        [t(l, "Voltage", "الجهد"), g.hz === 50 ? t(l, "400/230 V, 3-phase, 4-wire", "400/230 فولت، ثلاثي الأطوار، 4 أسلاك") : t(l, "To order", "حسب الطلب")],
        [t(l, "Power factor", "معامل القدرة"), "0.8"],
        [t(l, "Full-load current at 400 V (prime / standby)", "تيار الحمل الكامل على 400 فولت (أساسي / احتياطي)"), g.hz === 50 ? `${fmt(amps400(g.prime.kva))} / ${fmt(amps400(g.standby.kva))} A` : null],
        [t(l, "60 Hz rating", "القدرة على 60 هرتز"), g.hz === 50 ? hz60Text(g, l) : null],
      ]),
    },
    {
      id: "engine",
      title: t(l, "Engine", "المحرك"),
      rows: rows([
        [t(l, "Make and model", "الماركة والطراز"), `${brand} ${e.model}`],
        [t(l, "Cylinders", "الأسطوانات"), e.cylinders ? `${e.cylinders}${e.layout ? t(l, e.layout === "V" ? ", V" : ", in-line", e.layout === "V" ? "، على شكل V" : "، على خط واحد") : ""}` : null],
        [t(l, "Displacement", "السعة"), n(e.displacementL, "L")],
        [t(l, "Bore × stroke", "القطر × الشوط"), e.boreStrokeMm && `${e.boreStrokeMm} mm`],
        [t(l, "Aspiration", "نظام السحب"), e.aspiration && ASPIRATION[e.aspiration][l]],
        [t(l, "Governing", "منظم السرعة"), e.governing && t(l, e.governing === "electronic" ? "Electronic" : "Mechanical", e.governing === "electronic" ? "إلكتروني" : "ميكانيكي")],
        [t(l, "Cooling", "التبريد"), e.cooling === "air" ? t(l, "Air-cooled", "تبريد بالهواء") : t(l, "Water-cooled radiator", "مشعّ تبريد بالماء")],
        [t(l, "Lubricating oil capacity", "سعة زيت التزييت"), n(g.oilL, "L")],
        [t(l, "Coolant capacity", "سعة سائل التبريد"), n(g.coolantL, "L")],
        [t(l, "Radiator design ambient", "حرارة التصميم المحيطة للمشعّ"), n(g.ambientC, "°C")],
      ]),
    },
    {
      id: "alternator",
      title: t(l, "Alternator and control", "المولّد الكهربائي والتحكم"),
      rows: rows([
        [t(l, "Alternator", "المولّد (الألترنيتور)"), alternatorText(g, l)],
        [t(l, "Controller", "وحدة التحكم"), g.controller && `Deep Sea Electronics ${g.controller}`],
        [t(l, "Output breaker", "قاطع الخرج"), g.breaker && BREAKER[g.breaker][l]],
      ]),
    },
    {
      id: "fuel",
      title: t(l, "Fuel consumption", "استهلاك الوقود"),
      rows: fuel
        ? rows([
            [t(l, "50% of prime", "50% من القدرة الأساسية"), n(fuel.p50, "L/h")],
            [t(l, "75% of prime", "75% من القدرة الأساسية"), n(fuel.p75, "L/h")],
            [t(l, "100% of prime", "100% من القدرة الأساسية"), n(fuel.p100, "L/h")],
            [t(l, "Standby rating", "القدرة الاحتياطية"), n(fuel.standby, "L/h")],
          ])
        : [[t(l, "Fuel consumption", "استهلاك الوقود"), ON_REQUEST[l]]],
    },
    {
      id: "dimensions",
      title: t(l, "Dimensions, weight and sound", "الأبعاد والوزن والصوت"),
      rows: rows([
        [t(l, "Open set (L × W × H)", "مجموعة مفتوحة (طول × عرض × ارتفاع)"), g.open && dims(g.open)],
        [t(l, "Open set weight", "وزن المجموعة المفتوحة"), g.open && n(g.open.kg, "kg")],
        [t(l, "Open set base tank", "خزان القاعدة (مفتوحة)"), g.open && n(g.open.tankL ?? null, "L")],
        [g.enclosed?.container ? t(l, "Container (L × W × H)", "حاوية (طول × عرض × ارتفاع)") : t(l, "Silent canopy (L × W × H)", "كابينة عازلة للصوت (طول × عرض × ارتفاع)"), g.enclosed && dims(g.enclosed)],
        [t(l, "Container type", "نوع الحاوية"), g.enclosed?.container ?? null],
        [t(l, "Canopy weight", "وزن المجموعة بالكابينة"), g.enclosed && n(g.enclosed.kg, "kg")],
        [t(l, "Canopy base tank", "خزان القاعدة (بالكابينة)"), g.enclosed && n(g.enclosed.tankL ?? null, "L")],
        [t(l, "Sound pressure at 7 m", "مستوى الضغط الصوتي على 7 م"), g.noiseDb ? `${fmt(g.noiseDb)} dB(A) ± 3` : null],
      ]),
    },
  ];
  return groups.filter((x) => x.rows.length > 0);
}

/** Warranty line from site.ts (owner-confirmed). */
export function warrantyText(l: Locale) {
  const w = site.gensets.warranty;
  return t(
    l,
    `${w.months} months or ${fmt(w.hours)} running hours, whichever comes first`,
    `${w.months} شهرًا أو ${fmt(w.hours)} ساعة تشغيل، أيهما أسبق`,
  );
}

/** Range finder rows (compact: passed to a small client island). */
export function finderRows(l: Locale) {
  return gensets.map((g) => ({
    code: g.code,
    href: modelPath(g),
    family: g.family,
    brand: familyInfo(g.family).brand,
    engine: g.engine.model,
    prime: g.prime.kva,
    standby: g.standby.kva,
    hz: g.hz,
    summary: ratingLine(g, l),
  }));
}
