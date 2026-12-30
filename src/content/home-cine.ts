/**
 * Home hero: five cinematic scenes (src/components/home/CineHero.tsx). Headlines and sub-lines follow the owner's
 * brief (30 Dec 2026); scene 3 says "assembly", not "manufacturing" (owner: panels are assembled in-house, the
 * licence is Commercial, site.scope.manufacturing stays false). The detail lines carry the facts, from the range
 * data and site.ts only. Images: public/images/hero/scene-*.webp, generated for this site (illustrative), with the
 * official ATA mark placed on the canopy in scene 1; *-rtl.webp are the mirrored frames for Arabic pages.
 */
import type { L } from "./types";
import { ENGINE_FAMILIES, fmt, rangeOf } from "@/lib/gensets";

const R = rangeOf();
const ENGINES = ENGINE_FAMILIES.map((f) => f.brand);
const listEn = (xs: string[]) => `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
const listAr = (xs: string[]) => `${xs.slice(0, -1).join(" و")} و${xs[xs.length - 1]}`;

export type CineKey = "power" | "engine" | "assembly" | "switchgear" | "integration";

export type CineScene = {
  key: CineKey;
  /** Short name for the counter and the scene index. */
  label: string;
  headline: string;
  sub: string;
  /** Scenes 2–5: one factual line under the sub-line. */
  detail?: string;
  link?: { href: string; label: string };
  alt: string;
  /** object-position of the photo when the frame crops it (portrait and narrow screens). */
  focus: string;
};

export const cineScenes: L<CineScene[]> = {
  en: [
    {
      key: "power",
      label: "Power",
      headline: "Powering the future.",
      sub: "Reliable power. Engineered for performance.",
      alt: "ATA diesel generator in a silent canopy outside an office building at night",
      focus: "62% 60%",
    },
    {
      key: "engine",
      label: "Engineering",
      headline: "Engineered to perform.",
      sub: "Precision engineering meets uncompromising reliability.",
      detail: `Generating sets on ${listEn(ENGINES)} engines, from ${fmt(R.min)} to ${fmt(R.max)} kVA, sized for your load and duty.`,
      link: { href: "/generators", label: "Explore the generator range" },
      alt: "Close-up of a diesel engine with its turbocharger and alternator",
      focus: "58% 50%",
    },
    {
      key: "assembly",
      label: "Assembly",
      headline: "Assembled with precision.",
      sub: "Quality-driven assembly and engineering.",
      detail: "Design, supply and assembly of ATS, AMF and synchronizing panels and MDBs, to your single-line diagram.",
      link: { href: "/tools/panel-rfq-builder", label: "Specify a panel" },
      alt: "Technician tightening copper busbars inside a low-voltage panel",
      focus: "60% 50%",
    },
    {
      key: "switchgear",
      label: "Switchgear",
      headline: "Beyond power generation.",
      sub: "Complete electrical solutions designed for demanding applications.",
      detail: "MDB, SMDB, MCC, distribution boards, capacitor banks and control panels, with the cables that connect them.",
      link: { href: "/switchgear", label: "Explore switchgear" },
      alt: "Row of switchgear cabinets with digital meters in a switch room",
      focus: "70% 50%",
    },
    {
      key: "integration",
      label: "Integration",
      headline: "One partner. Complete power solutions.",
      sub: "From power generation to electrical distribution, we deliver integrated solutions.",
      detail: "One quotation for the set, the changeover and distribution panels and the cables, delivered anywhere in the UAE.",
      link: { href: "/request-quote", label: "Request a quote" },
      alt: "Three generators in silent canopies and a switchgear room at an industrial site at dusk",
      focus: "55% 60%",
    },
  ],
  ar: [
    {
      key: "power",
      label: "الطاقة",
      headline: "نمدّ المستقبل بالطاقة.",
      sub: "طاقة يُعتمد عليها، بهندسة تخدم الأداء.",
      alt: "مولد ديزل من ATA داخل كابينة عازلة للصوت أمام مبنى مكاتب ليلاً",
      focus: "38% 60%",
    },
    {
      key: "engine",
      label: "الهندسة",
      headline: "هندسة تصنع الأداء.",
      sub: "دقة هندسية تلتقي بموثوقية بلا تنازل.",
      detail: `مجموعات توليد بمحركات ${listAr(ENGINES)}، من ${fmt(R.min)} إلى ${fmt(R.max)} ك.ف.أ، تُختار قدرتها وفق حملك وطبيعة التشغيل.`,
      link: { href: "/generators", label: "تصفّح فئة المولدات" },
      alt: "لقطة قريبة لمحرك ديزل مع الشاحن التوربيني والمولّد الكهربائي",
      focus: "42% 50%",
    },
    {
      key: "assembly",
      label: "التجميع",
      headline: "تجميع بدقة.",
      sub: "تجميع وهندسة بمعايير جودة واضحة.",
      detail: "تصميم وتوريد وتجميع لوحات ATS وAMF والتزامن ولوحات التوزيع الرئيسية، وفق مخططك أحادي الخط.",
      link: { href: "/tools/panel-rfq-builder", label: "حدّد مواصفات لوحتك" },
      alt: "فني يربط قضبان التوزيع النحاسية داخل لوحة جهد منخفض",
      focus: "40% 50%",
    },
    {
      key: "switchgear",
      label: "اللوحات",
      headline: "أبعد من توليد الطاقة.",
      sub: "حلول كهربائية متكاملة للتطبيقات الأكثر تطلباً.",
      detail: "لوحات MDB وSMDB وMCC ولوحات التوزيع ومكثفات تحسين معامل القدرة ولوحات التحكم، مع الكابلات التي تربطها.",
      link: { href: "/switchgear", label: "تصفّح اللوحات الكهربائية" },
      alt: "صف من خزائن اللوحات الكهربائية بعدادات رقمية في غرفة لوحات",
      focus: "30% 50%",
    },
    {
      key: "integration",
      label: "التكامل",
      headline: "شريك واحد. حلول طاقة متكاملة.",
      sub: "من توليد الطاقة إلى توزيعها، نقدّم حلولاً متكاملة.",
      detail: "عرض سعر واحد يشمل المولد ولوحات التحويل والتوزيع والكابلات، مع التسليم في أي إمارة.",
      link: { href: "/request-quote", label: "اطلب عرض سعر" },
      alt: "ثلاثة مولدات داخل كبائن عازلة للصوت وغرفة لوحات كهربائية في موقع صناعي عند الغسق",
      focus: "45% 60%",
    },
  ],
};

export const cineText: L<{ scenes: string; scroll: string; next: string; discover: string; note: string; of: string }> = {
  en: { scenes: "Scenes", scroll: "Scroll down", next: "Next scene", discover: "Discover our solutions", note: "Illustrative images", of: "of" },
  ar: { scenes: "المشاهد", scroll: "مرّر للأسفل", next: "المشهد التالي", discover: "اكتشف حلولنا", note: "صور توضيحية", of: "من" },
};

/**
 * Tiny blurred previews of scene 1 (32 × 18 WebP, ~200 bytes): the photo's mood behind the copy on screens where
 * the full photo would push the headline out of the LCP slot. At this size the browser treats it as low-content
 * and leaves the text as the LCP element. Regenerate when scene-power*.webp changes.
 */
export const powerBlur: L<string> = {
  en: "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAADwBACdASogABIAPu1orlCppaQiqAqpMB2JQBaexAAIEsOWCJPWhUu72kp1VIOhlzAA/vaHTLYsaSMUsTVKDORC2Io0ofy3MR3Il/65idoh82N/ujnOEBKbi4SZSQ7RjutlM4/qpr9L3QpbxNVc2N23jmykpExcoFvFYDnz5g7cdHKWCN/mVzG51OstYrz4BsoBh+HsUn/MNf05bn/g3Jsnp0uMVo/7j4lSCvUgAgAAAA==",
  ar: "data:image/webp;base64,UklGRrYAAABXRUJQVlA4IKoAAABwBQCdASogABIAPu1qrFEppaQiqAqpMB2JQBajabLAAFQ/rdwjn4O7KPyWysyHrkoOGZGAAP7vLWiJXnlbp2ymluUd2noP0gJLlftdG1pq3SrwrBfaSXCPyh6RDZnw1fiwySwIsyfXpg4RtT8b3nzkgbKi45fQyrL416ox6xL8XANfrumEj7O+t3cjel1nPjIjppanZK1G507laIcItxT2EOryCRx0qAAAAA==",
};
