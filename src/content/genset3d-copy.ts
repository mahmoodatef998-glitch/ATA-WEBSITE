/**
 * Copy for the 3D home hero (src/components/home/GensetHero.tsx). Pure functions over one model's figures,
 * shared by the server render and the lazy client scripts that swap the model (src/components/home/genset-picker.ts)
 * and label the 3D scene (src/components/three/genset-hero.ts), so it must not import the range data itself: the hero ships only `HeroModel` rows.
 * Every figure comes from the range data; wording follows the datasheets and site.ts (supply and integration,
 * no manufacturing claim).
 */
import type { Locale } from "@/i18n/routing";
import type { L } from "./types";

export type HeroModel = {
  slug: string;
  code: string;
  family: string;
  brand: string;
  prime: number;
  standby: number;
  /** enclosed (canopy) size, mm */
  l: number;
  w: number;
  h: number;
  kg: number | null;
  tank: number | null;
  cyl: number | null;
  layout: "inline" | "V" | null;
  engine: string;
  disp: number | null;
  /** alternator frames offered, e.g. "Leroy-Somer TAL-A44-J" */
  alt: string[];
  ctl: string | null;
  noise: number | null;
};

/**
 * The parts, in the order of STAGES (src/components/three/stages.ts). The last stage there, "dims", has no caption:
 * the picker card takes its place.
 */
export const PART_KEYS = ["base", "engine", "alternator", "cooling", "controller", "canopy"] as const;
export type HeroPart = (typeof PART_KEYS)[number];

// Local copy of lib/gensets fmt: importing lib/gensets would pull the whole range into the client chunk.
const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 1 });
const t = (l: Locale, en: string, ar: string) => (l === "en" ? en : ar);
const cylAr = (n: number) => `${n} ${n <= 10 ? "أسطوانات" : "أسطوانة"}`;

export function stageCopy(m: HeroModel, l: Locale): Record<HeroPart, { title: string; body: string }> {
  return {
    base: {
      title: t(l, "Base frame and fuel tank", "القاعدة وخزان الوقود"),
      body: m.tank
        ? t(l, `A steel base frame with a ${fmt(m.tank)} L fuel tank built in.`, `قاعدة فولاذية بخزان وقود مدمج سعته ${fmt(m.tank)} لتر.`)
        : t(l, "A steel base frame; fuel tank capacity confirmed on the quotation.", "قاعدة فولاذية، وتُحدَّد سعة خزان الوقود في عرض السعر."),
    },
    engine: {
      title: t(l, "Diesel engine", "محرك الديزل"),
      body:
        `${m.brand} ${m.engine}` +
        (m.cyl ? t(l, `, ${m.cyl} cylinders`, `، ${cylAr(m.cyl)}`) : "") +
        (m.disp ? t(l, `, ${fmt(m.disp)} L`, `، سعة ${fmt(m.disp)} لتر`) : "") +
        ".",
    },
    alternator: {
      title: t(l, "Alternator", "المولّد الكهربائي"),
      body: m.alt.length
        ? t(l, `Brushless alternator: ${m.alt.join(" or ")}.`, `مولّد كهربائي بدون فرش: ${m.alt.join(" أو ")}.`)
        : t(l, "Brushless, self-excited alternator; make and frame confirmed on the quotation.", "مولّد كهربائي بدون فرش وذاتي الإثارة؛ تُحدَّد الماركة والإطار في عرض السعر."),
    },
    cooling: {
      title: t(l, "Radiator and fan", "المبرّد والمروحة"),
      body: t(l, "The cooling package: radiator, fan and hoses, matched to the engine.", "حزمة التبريد: المبرّد (الرادياتير) والمروحة والخراطيم، مطابقة للمحرك."),
    },
    controller: {
      title: t(l, "Controller", "وحدة التحكم"),
      body: m.ctl
        ? t(l, `Deep Sea Electronics ${m.ctl} auto-start controller with protection and metering.`, `وحدة تحكم Deep Sea Electronics ${m.ctl} بالتشغيل التلقائي مع الحماية والقياس.`)
        : t(l, "Auto-start controller with protection and metering.", "وحدة تحكم بالتشغيل التلقائي مع الحماية والقياس."),
    },
    canopy: {
      title: t(l, "Sound-attenuated canopy", "الكابينة الكاتمة للصوت"),
      body: m.noise
        ? t(l, `Weatherproof canopy with access doors, about ${fmt(m.noise)} dB(A) at 7 m.`, `كابينة مقاومة للعوامل الجوية بأبواب صيانة، ومستوى ضجيج نحو ${fmt(m.noise)} dB(A) على بعد 7 م.`)
        : t(l, "Weatherproof canopy with access doors; noise level on the datasheet.", "كابينة مقاومة للعوامل الجوية بأبواب صيانة؛ مستوى الضجيج في نشرة البيانات."),
    },
  };
}

/** Rows of the spec card: [label, value]. Labels never change with the model, values do. */
export function specRows(m: HeroModel, l: Locale): [string, string][] {
  const onReq = t(l, "On request", "عند الطلب");
  return [
    [t(l, "Prime / standby", "أساسي / احتياطي"), `${fmt(m.prime)} / ${fmt(m.standby)} ${t(l, "kVA", "ك.ف.أ")}`],
    [t(l, "L × W × H", "الطول × العرض × الارتفاع"), `${fmt(m.l)} × ${fmt(m.w)} × ${fmt(m.h)} ${t(l, "mm", "مم")}`],
    [t(l, "Weight", "الوزن"), m.kg ? `${fmt(m.kg)} ${t(l, "kg", "كجم")}` : onReq],
    [t(l, "Fuel tank", "خزان الوقود"), m.tank ? `${fmt(m.tank)} ${t(l, "L", "لتر")}` : onReq],
    [t(l, "Engine", "المحرك"), `${m.brand} ${m.engine}`],
  ];
}

export const dimLabel = (mm: number, l: Locale) => `${fmt(mm)} ${t(l, "mm", "مم")}`;
export const optionLabel = (m: HeroModel, l: Locale) => `${m.code} — ${fmt(m.prime)} ${t(l, "kVA", "ك.ف.أ")}`;
export const modelHref = (m: HeroModel, l: Locale) => `/${l}/generators/${m.family}/${m.slug}`;
export const sheetHref = (m: HeroModel) => `/datasheets/${m.code}.pdf`;

export const heroText: L<{
  label: string;
  hint: string;
  play: string;
  replay: string;
  pick: string;
  modelPage: string;
  sheet: string;
  quote: string;
  person: string;
  alt: string;
  note: string;
  cardTitle: string;
  cardBody: string;
}> = {
  en: {
    label: "How an ATA generating set comes together",
    hint: "Scroll to build it",
    play: "Watch it assemble in 3D",
    replay: "Play again",
    pick: "Choose a model",
    modelPage: "Model page",
    sheet: "Datasheet (PDF)",
    quote: "Request a quote",
    person: "1.75 m",
    alt: "ATA diesel generating set in a sound-attenuated canopy, 3D view",
    note: "Illustrative 3D image",
    cardTitle: "Its real size",
    cardBody: "Pick any set in the range: the model, its dimensions and its datasheet follow.",
  },
  ar: {
    label: "كيف تتكوّن مجموعة توليد من ATA",
    hint: "مرّر للأسفل لتركيبها",
    play: "شاهد التركيب بالأبعاد الثلاثية",
    replay: "إعادة التشغيل",
    pick: "اختر الطراز",
    modelPage: "صفحة الطراز",
    sheet: "نشرة البيانات (PDF)",
    quote: "اطلب عرض سعر",
    person: "1.75 م",
    alt: "مجموعة توليد ديزل من ATA داخل كابينة كاتمة للصوت، منظر ثلاثي الأبعاد",
    note: "صورة توضيحية ثلاثية الأبعاد",
    cardTitle: "مقاسها الحقيقي",
    cardBody: "اختر أي مجموعة من التشكيلة، فيتغيّر النموذج وأبعاده ونشرة بياناته معها.",
  },
};

/** The hand-turned 3D view on model pages (src/components/gensets/ModelVisual.tsx). */
export const viewerText: L<{ view: string; hint: string; left: string; right: string; label: string }> = {
  en: {
    view: "View in 3D",
    hint: "Drag to turn",
    left: "Turn left",
    right: "Turn right",
    label: "3D view with the canopy dimensions",
  },
  ar: {
    view: "عرض ثلاثي الأبعاد",
    hint: "اسحب للتدوير",
    left: "تدوير لليسار",
    right: "تدوير لليمين",
    label: "عرض ثلاثي الأبعاد بمقاسات الكابينة",
  },
};
