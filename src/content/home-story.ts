/**
 * Home hero: the five scenes of the power story (src/components/home/SparkHero.tsx). The headlines follow the owner's
 * brief (30 Dec 2026); each scene then says one short line (owner, 2 Jan 2027: smaller text, a summary per scene).
 * Scene 3 says "assembly", not "manufacturing" (owner: panels are assembled in-house, the licence is Commercial,
 * site.scope.manufacturing stays false). Facts come from the range data and site.ts only. The drawings are built in
 * code (src/components/spark/), so they are illustrative.
 */
import type { L } from "./types";
import { ENGINE_FAMILIES, fmt, rangeOf } from "@/lib/gensets";

const R = rangeOf();
const BRANDS = ENGINE_FAMILIES.length;

export type StoryKey = "power" | "engine" | "assembly" | "switchgear" | "integration";

export type StoryScene = {
  key: StoryKey;
  /** Short name for the rail (the scene index). */
  label: string;
  headline: string;
  /** Scenes 2–5: the scene in one short line (scene 1 carries the page's intro instead). */
  sub?: string;
  link?: { href: string; label: string };
};

export const storyScenes: L<StoryScene[]> = {
  en: [
    { key: "power", label: "Power", headline: "Powering the future." },
    {
      key: "engine",
      label: "Engineering",
      headline: "Engineered to perform.",
      sub: `${BRANDS} engine brands, ${fmt(R.min)} to ${fmt(R.max)} kVA, sized to your load.`,
      link: { href: "/generators", label: "Explore the generator range" },
    },
    {
      key: "assembly",
      label: "Assembly",
      headline: "Assembled with precision.",
      sub: "ATS, AMF and synchronizing panels and MDBs, assembled to your SLD.",
      link: { href: "/tools/panel-rfq-builder", label: "Specify a panel" },
    },
    {
      key: "switchgear",
      label: "Switchgear",
      headline: "Beyond power generation.",
      sub: "MDB, SMDB, MCC and capacitor banks, with the cables that connect them.",
      link: { href: "/switchgear", label: "Explore switchgear" },
    },
    {
      key: "integration",
      label: "Integration",
      headline: "One partner. Complete power solutions.",
      sub: "One quotation for the set, the panels and the cables, anywhere in the UAE.",
      link: { href: "/request-quote", label: "Request a quote" },
    },
  ],
  ar: [
    { key: "power", label: "الطاقة", headline: "نمدّ المستقبل بالطاقة." },
    {
      key: "engine",
      label: "الهندسة",
      headline: "هندسة تصنع الأداء.",
      sub: `${BRANDS} علامات محركات، من ${fmt(R.min)} إلى ${fmt(R.max)} ك.ف.أ، بقدرة تناسب حملك.`,
      link: { href: "/generators", label: "تصفّح فئة المولدات" },
    },
    {
      key: "assembly",
      label: "التجميع",
      headline: "تجميع بدقة.",
      sub: "لوحات ATS وAMF والتزامن ولوحات التوزيع الرئيسية، تُجمَّع وفق مخططك.",
      link: { href: "/tools/panel-rfq-builder", label: "حدّد مواصفات لوحتك" },
    },
    {
      key: "switchgear",
      label: "اللوحات",
      headline: "أبعد من توليد الطاقة.",
      sub: "لوحات MDB وSMDB وMCC ومكثفات تحسين القدرة، مع الكابلات التي تربطها.",
      link: { href: "/switchgear", label: "تصفّح اللوحات الكهربائية" },
    },
    {
      key: "integration",
      label: "التكامل",
      headline: "شريك واحد. حلول طاقة متكاملة.",
      sub: "عرض سعر واحد للمولد واللوحات والكابلات، في أي إمارة.",
      link: { href: "/request-quote", label: "اطلب عرض سعر" },
    },
  ],
};

export const storyText: L<{ scenes: string; scroll: string; discover: string; note: string; model: string }> = {
  en: { scenes: "The story, scene by scene", scroll: "Scroll down", discover: "Discover our solutions", note: "Illustrative drawings and image", model: "silent canopy, to scale" },
  ar: { scenes: "القصة، مشهداً مشهداً", scroll: "مرّر للأسفل", discover: "اكتشف حلولنا", note: "رسومات وصورة توضيحية", model: "كابينة عازلة للصوت، بالمقاس" },
};

