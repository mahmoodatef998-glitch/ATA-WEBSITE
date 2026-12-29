/**
 * Home hero story: the layers of an ATA generating set, revealed as the visitor scrolls
 * (src/components/home/BuildHero.tsx, scene "build" in src/components/motion/scenes.ts).
 * Every line matches the datasheet scope (scripts/build-datasheets.ts → scopeOf) and site.ts;
 * no manufacturing claim (site.scope.manufacturing is false).
 */
import type { L } from "./types";
import { ENGINE_FAMILIES, fmt, rangeOf, warrantyText } from "@/lib/gensets";

const R = rangeOf();
const ENGINES = ENGINE_FAMILIES.map((f) => f.brand);
const list = (xs: string[]) => `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
const listAr = (xs: string[]) => `${xs.slice(0, -1).join(" و")} و${xs[xs.length - 1]}`;

export type BuildStep = { title: string; body: string };
export type BuildCopy = {
  label: string;
  hint: string;
  steps: BuildStep[];
  parts: { radiator: string; engine: string; alternator: string; tank: string; controller: string; panel: string };
  alt: string;
  note: string;
};

export const buildStory: L<BuildCopy> = {
  en: {
    label: "How an ATA generating set comes together",
    hint: "Scroll to open it up",
    steps: [
      {
        title: "Sized to your load",
        body: `Send a load list, BOQ or SLD. We match it to one of ${R.count} sets from ${fmt(R.min)} to ${fmt(R.max)} kVA, rated for prime or standby duty.`,
      },
      {
        title: "Engine and alternator",
        body: `A ${list(ENGINES)} diesel engine with its radiator, coupled to a matched alternator on a steel base frame with a built-in fuel tank on most sets.`,
      },
      {
        title: "Control and protection",
        body: "An auto-start controller with protection and metering, and an output breaker sized to the set, ready to take a start signal from your changeover panel.",
      },
      {
        title: "Canopy or container",
        body: "A weatherproof, sound-attenuated canopy, or a containerised build for the largest sets. Noise level, dimensions and weight are on every datasheet.",
      },
      {
        title: "Tied into your panels",
        body: `We design, supply and integrate the ATS, AMF or synchronizing panel that connects the set to your MDB. Warranty: ${warrantyText("en")}.`,
      },
    ],
    parts: {
      radiator: "Radiator and fan",
      engine: "Diesel engine",
      alternator: "Alternator",
      tank: "Base frame and fuel tank",
      controller: "Auto-start controller",
      panel: "ATS / AMF panel",
    },
    alt: "ATA diesel generating set in a sound-attenuated canopy",
    note: "Illustrative image",
  },
  ar: {
    label: "كيف تتكوّن مجموعة توليد من ATA",
    hint: "مرّر للأسفل لترى ما بداخلها",
    steps: [
      {
        title: "مقاسة على أحمالك",
        body: `أرسل قائمة الأحمال أو جدول الكميات أو المخطط أحادي الخط، ونختار لك المجموعة المناسبة من ${R.count} طرازاً بين ${fmt(R.min)} و${fmt(R.max)} ك.ف.أ، بتصنيف تشغيل أساسي أو احتياطي.`,
      },
      {
        title: "المحرك والمولّد",
        body: `محرك ديزل من ${listAr(ENGINES)} مع المبرّد (الرادياتير)، مقترن بمولّد كهربائي مناسب له على قاعدة فولاذية، وفي معظم المجموعات خزان وقود مدمج في القاعدة.`,
      },
      {
        title: "التحكم والحماية",
        body: "وحدة تحكم بالتشغيل التلقائي مع الحماية والقياس، وقاطع خرج مقاس على قدرة المجموعة، جاهزة لاستقبال أمر التشغيل من لوحة التحويل.",
      },
      {
        title: "كابينة أو حاوية",
        body: "كابينة كاتمة للصوت ومقاومة للعوامل الجوية، أو حاوية للمجموعات الأكبر. مستوى الضجيج والأبعاد والوزن مذكورة في نشرة كل طراز.",
      },
      {
        title: "موصولة بلوحاتك",
        body: `نصمّم ونورّد ونجمّع لوحة ATS أو AMF أو لوحة التزامن التي تربط المجموعة بلوحة التوزيع الرئيسية. الضمان: ${warrantyText("ar")}.`,
      },
    ],
    parts: {
      radiator: "المبرّد والمروحة",
      engine: "محرك الديزل",
      alternator: "المولّد الكهربائي",
      tank: "القاعدة وخزان الوقود",
      controller: "وحدة التحكم التلقائي",
      panel: "لوحة ATS / AMF",
    },
    alt: "مجموعة توليد ديزل من ATA داخل كابينة كاتمة للصوت",
    note: "صورة توضيحية",
  },
};
