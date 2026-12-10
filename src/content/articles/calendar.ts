/**
 * The content calendar (docs/content-calendar.md) as data, for the admin "Content plan" page and
 * the Monday routine email. One EN + AR article a week; after week 4, todo topics are re-ranked by
 * Search Console demand (impressions of queries that match `keywords`).
 * `slug` is set once the article exists in git; its date and review state come from the article.
 */
export type CalendarItem = {
  n: number;
  /** Working title (English, admin only). */
  topic: string;
  /** Search phrases the article should answer, in English and Arabic (matched against GSC queries). */
  keywords: string[];
  /** Pages it supports. */
  links: string[];
  slug?: string;
  /** ⚠️ regulatory/tariff content: drafted, then held for the owner's review. */
  review?: boolean;
  note?: string;
};

export const calendar: CalendarItem[] = [
  {
    n: 1,
    topic: "MDB vs SMDB vs DB: what each panel does in a UAE building",
    keywords: ["mdb vs smdb", "main distribution board", "sub main distribution board", "لوحة التوزيع الرئيسية", "الفرق بين mdb و smdb"],
    links: ["/switchgear/mdb", "/switchgear/smdb", "/switchgear/distribution-boards"],
    slug: "mdb-vs-smdb-vs-db",
  },
  {
    n: 2,
    topic: "Forms of separation (Form 1–4) explained",
    keywords: ["forms of separation", "form 4b panel", "form 3b switchboard", "انواع الفصل في اللوحات", "form 4 لوحة"],
    links: ["/switchgear", "/tools/panel-rfq-builder"],
    slug: "forms-of-separation-explained",
  },
  {
    n: 3,
    topic: "How to size an ATS panel for a generator",
    keywords: ["ats panel sizing", "ats size for generator kva", "automatic transfer switch size", "مقاس لوحة ats", "تحويل اوتوماتيكي مولد"],
    links: ["/switchgear/ats-panels", "/generators"],
    slug: "ats-panel-sizing-for-generators",
  },
  {
    n: 4,
    topic: "Cable sizing in the UAE: current, voltage drop, installation method",
    keywords: ["cable size calculation", "cable sizing uae", "voltage drop calculation", "حساب مقاس الكابل", "هبوط الجهد"],
    links: ["/tools/cable-size-calculator", "/cables"],
    slug: "cable-sizing-uae-guide",
  },
  {
    n: 5,
    topic: "XLPE vs PVC cables; armoured vs unarmoured: when to use which",
    keywords: ["xlpe vs pvc cable", "armoured vs unarmoured cable", "swa cable", "xlpe cable", "كابل xlpe", "كابل مسلح", "الفرق بين كابل xlpe و pvc"],
    links: ["/cables/armoured-cables", "/cables/lv-power-cables"],
    slug: "xlpe-vs-pvc-armoured-cables",
  },
  {
    n: 6,
    topic: "⚠️ APFC / capacitor bank panels: power factor correction and DEWA/SEWA bills",
    keywords: ["apfc panel", "capacitor bank panel", "power factor correction", "لوحة تحسين معامل القدرة", "مكثفات معامل القدرة"],
    links: ["/switchgear/capacitor-banks-apfc"],
    review: true,
    note: "Tariff and penalty rules need the owner's review before publishing.",
  },
  {
    n: 7,
    topic: "AMF vs ATS vs synchronizing panels",
    keywords: ["amf panel", "amf vs ats", "synchronizing panel", "generator synchronization panel", "لوحة amf", "لوحة تزامن المولدات"],
    links: ["/switchgear/amf-panels", "/switchgear/ats-panels", "/switchgear/synchronizing-panels"],
    slug: "amf-vs-ats-vs-synchronizing-panels",
  },
  {
    n: 8,
    topic: "What to include in a panel RFQ (SLD, BOQ, short-circuit level, IP, forms) + checklist",
    keywords: ["panel rfq", "switchgear rfq checklist", "panel quotation requirements", "طلب عرض سعر لوحة كهربائية", "مواصفات لوحة كهربائية"],
    links: ["/request-quote", "/tools/panel-rfq-builder"],
    slug: "panel-rfq-checklist",
  },
  {
    n: 9,
    topic: "Schneider vs ABB vs Eaton vs LS breakers: how to choose (neutral, factual)",
    keywords: ["schneider vs abb breaker", "acb mccb brands", "ls breaker", "eaton breaker", "قواطع شنايدر", "قواطع abb"],
    links: ["/switchgear", "/brands/schneider-electric", "/brands/abb", "/brands/eaton", "/brands/ls"],
  },
  {
    n: 10,
    topic: "LSZH and fire-resistant cables for hospitals, towers and tunnels",
    keywords: ["lszh cable", "fire resistant cable", "fire rated cable", "كابل lszh", "كابل مقاوم للحريق"],
    links: ["/cables/fire-resistant-lszh-cables", "/industries/hospitals", "/industries/buildings-towers"],
  },
  {
    n: 11,
    topic: "MCC panels for pumps, HVAC and factories",
    keywords: ["mcc panel", "motor control centre", "pump control panel", "لوحة mcc", "لوحة تحكم المحركات"],
    links: ["/switchgear/mcc", "/industries/factories"],
  },
  {
    n: 12,
    topic: "⚠️ Exporting electrical equipment from SAIF Zone to GCC/Africa",
    keywords: ["export electrical equipment uae", "saif zone export", "تصدير معدات كهربائية من الامارات"],
    links: ["/about"],
    review: true,
    note: "Needs the owner's review and `site.scope.exportMarkets`.",
  },
];
