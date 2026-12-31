/**
 * Home hero: the five scenes of the power story (src/components/home/SparkHero.tsx). Headlines and sub-lines follow
 * the owner's brief (30 Dec 2026); scene 3 says "assembly", not "manufacturing" (owner: panels are assembled in-house,
 * the licence is Commercial, site.scope.manufacturing stays false). The detail lines carry the facts, from the range
 * data and site.ts only. The drawings are built in code (src/components/spark/), so they are illustrative.
 */
import type { L } from "./types";
import { ENGINE_FAMILIES, fmt, rangeOf } from "@/lib/gensets";

const R = rangeOf();
const ENGINES = ENGINE_FAMILIES.map((f) => f.brand);
const listEn = (xs: string[]) => `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
const listAr = (xs: string[]) => `${xs.slice(0, -1).join(" و")} و${xs[xs.length - 1]}`;

export type StoryKey = "power" | "engine" | "assembly" | "switchgear" | "integration";

export type StoryScene = {
  key: StoryKey;
  /** Short name for the rail (the scene index). */
  label: string;
  headline: string;
  sub: string;
  /** Scenes 2–5: one factual line under the sub-line. */
  detail?: string;
  link?: { href: string; label: string };
};

export const storyScenes: L<StoryScene[]> = {
  en: [
    {
      key: "power",
      label: "Power",
      headline: "Powering the future.",
      sub: "Reliable power. Engineered for performance.",
    },
    {
      key: "engine",
      label: "Engineering",
      headline: "Engineered to perform.",
      sub: "Precision engineering meets uncompromising reliability.",
      detail: `Generating sets on ${listEn(ENGINES)} engines, from ${fmt(R.min)} to ${fmt(R.max)} kVA, sized for your load and duty.`,
      link: { href: "/generators", label: "Explore the generator range" },
    },
    {
      key: "assembly",
      label: "Assembly",
      headline: "Assembled with precision.",
      sub: "Quality-driven assembly and engineering.",
      detail: "Design, supply and assembly of ATS, AMF and synchronizing panels and MDBs, to your single-line diagram.",
      link: { href: "/tools/panel-rfq-builder", label: "Specify a panel" },
    },
    {
      key: "switchgear",
      label: "Switchgear",
      headline: "Beyond power generation.",
      sub: "Complete electrical solutions designed for demanding applications.",
      detail: "MDB, SMDB, MCC, distribution boards, capacitor banks and control panels, with the cables that connect them.",
      link: { href: "/switchgear", label: "Explore switchgear" },
    },
    {
      key: "integration",
      label: "Integration",
      headline: "One partner. Complete power solutions.",
      sub: "From power generation to electrical distribution, we deliver integrated solutions.",
      detail: "One quotation for the set, the changeover and distribution panels and the cables, delivered anywhere in the UAE.",
      link: { href: "/request-quote", label: "Request a quote" },
    },
  ],
  ar: [
    {
      key: "power",
      label: "الطاقة",
      headline: "نمدّ المستقبل بالطاقة.",
      sub: "طاقة يُعتمد عليها، بهندسة تخدم الأداء.",
    },
    {
      key: "engine",
      label: "الهندسة",
      headline: "هندسة تصنع الأداء.",
      sub: "دقة هندسية تلتقي بموثوقية بلا تنازل.",
      detail: `مجموعات توليد بمحركات ${listAr(ENGINES)}، من ${fmt(R.min)} إلى ${fmt(R.max)} ك.ف.أ، تُختار قدرتها وفق حملك وطبيعة التشغيل.`,
      link: { href: "/generators", label: "تصفّح فئة المولدات" },
    },
    {
      key: "assembly",
      label: "التجميع",
      headline: "تجميع بدقة.",
      sub: "تجميع وهندسة بمعايير جودة واضحة.",
      detail: "تصميم وتوريد وتجميع لوحات ATS وAMF والتزامن ولوحات التوزيع الرئيسية، وفق مخططك أحادي الخط.",
      link: { href: "/tools/panel-rfq-builder", label: "حدّد مواصفات لوحتك" },
    },
    {
      key: "switchgear",
      label: "اللوحات",
      headline: "أبعد من توليد الطاقة.",
      sub: "حلول كهربائية متكاملة للتطبيقات الأكثر تطلباً.",
      detail: "لوحات MDB وSMDB وMCC ولوحات التوزيع ومكثفات تحسين معامل القدرة ولوحات التحكم، مع الكابلات التي تربطها.",
      link: { href: "/switchgear", label: "تصفّح اللوحات الكهربائية" },
    },
    {
      key: "integration",
      label: "التكامل",
      headline: "شريك واحد. حلول طاقة متكاملة.",
      sub: "من توليد الطاقة إلى توزيعها، نقدّم حلولاً متكاملة.",
      detail: "عرض سعر واحد يشمل المولد ولوحات التحويل والتوزيع والكابلات، مع التسليم في أي إمارة.",
      link: { href: "/request-quote", label: "اطلب عرض سعر" },
    },
  ],
};

export const storyText: L<{ scenes: string; scroll: string; discover: string; note: string; model: string }> = {
  en: { scenes: "The story, scene by scene", scroll: "Scroll down", discover: "Discover our solutions", note: "Illustrative drawings and image", model: "silent canopy, to scale" },
  ar: { scenes: "القصة، مشهداً مشهداً", scroll: "مرّر للأسفل", discover: "اكتشف حلولنا", note: "رسومات وصورة توضيحية", model: "كابينة عازلة للصوت، بالمقاس" },
};

