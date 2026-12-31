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
 * Tiny previews of scene 1 for small screens (48 × 64 WebP, under 520 bytes): a portrait crop of the frame around the
 * canopy and its ATA mark (x 37–79 % of scene-power.webp, 21–63 % of the mirrored -rtl file), so it lines up with the
 * sharp frame that fades in at the first scroll or tap. At well under 0.05 bits per displayed pixel the browser treats
 * it as low-content and leaves the copy as the LCP element. Regenerate when scene-power*.webp changes.
 */
export const powerBlur: L<string> = {
  en: "data:image/webp;base64,UklGRtoBAABXRUJQVlA4IM4BAADQCgCdASowAEAAPq1GnkmmI6MhMBVeqMAViWMAqo/bJ4ABe14cCAHG3rl0TGEWzc6vhVY6gAlKQc9J82BpUz35xpKLHO+44Y5/X2wG8mvCjr79LqyO2lMvRhqjdQVAAAD+/KYjHOts9LEfIO/t5jNOtyG63ipkqj2ZPADrSs92VCdv1Jwrfw71I4e2gZ+V/7+tWejeM6eQmJC+2G1fLdmHqLT1EKxz8hvkr4DzHiAfzu1gthgNxSQRk21BPJZ2z9+8qArPoSe3p5fhuckB1G27ImDCLdRo17RiuA6mzVWvrDEqbAwbDMeHLfeIOKH0M7hZNWq/qeIzkM0JlvTIJj9cJTGtkEAMWesgljaYIumI3NWOd77gDFmoBxTUa8+iW1UB5jtQV5Qv5FovnK7G+A3UpiIDMeDLU23/FeiTqv88NaYNqFFxoVQ+nSIYxqv3qJ+kt0FIPcfUykQcLiAnSRnpHo92O5wc6FWK+iF964onJiMghbxv7HHOgl+bXjMt3EHaoZTQk5g5kNb8qd9vWHeRX1BRlR5BVVQXBMDzxFW5oiVz0Oc3AZioYO7jSEa23uZBZNw5sHyjk5vRlZvMwBLWROVxbwYKwY8MRUP+AAA=",
  ar: "data:image/webp;base64,UklGRvIBAABXRUJQVlA4IOYBAACwCgCdASowAEAAPrVGn0onI6KhsrJMyOAWiWMAtDIAdX+eL2NSStrWnVrwfjV85KP6LgtubelyrKiJZqWG+zKfmste1AW6p7c+rnycv2g8W6455K3T563nrbU1utAgAP772YRPEeCF5hfQJkmvE3dmmq+/5eDEGvi+a1yxe5Ygz72TOnEjNoooLiorSWuar3SLTb0swkH11+pmj7zVd1+Od7d3txJjnY1Yba0PRiPJR/GtgbWxus0MrKdS1sy/IZPjQYhG0HZtXkhqbnvtsHNSs0hg62Rj3oew+TGntZsvKdA+zlmTiIdFeyHf7UU4ArfLyB22mBuqU1ZektMD5r+nkcVMAy8lDaDBhQa3VLQhv6O8jR3B2pGGbZ1Ye1LodukR1CMNM0oHfCjSkwXTz8jb7zKsBeqJ1bv/E5tlwesOGZ55HLQBG4NblFaf16Fosn0hb+DWtt5v51Mavf0MdlNJFlaLL2K3j24vvQ8SWpbp7mOwk8GIHMFbPbT5Vk9LVXNATCm5LcYX/fgcIYe9jqsiOH06jRp4fpznmp5wc9dKX+WXMQA+vUzkIWnnCI01/Rs8vrgDCrqWQ42RynYsh8+9WKen405gf5SStvULNboqo6zUh3iUChCHkdou3SEky3dwMbI/AAA=",
};
