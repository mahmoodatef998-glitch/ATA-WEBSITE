/**
 * Company facts. The ONLY place NAP (name, address, phone) and legal data live.
 * Source: SAIF Zone licence, MOA and letterhead. Do not add facts that are not on
 * those documents. Anything awaiting the owner is listed in OWNER_PENDING and
 * stays null until confirmed (`npm run check:launch` fails while any remain).
 */

// [OWNER] ataswg.com is closed (28 Dec 2026). For the new domain set NEXT_PUBLIC_SITE_URL in Vercel and rebuild the
// datasheets with it (docs/launch.md §0). The email addresses below follow the domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ataswg.com").replace(/\/$/, "");
/** Bare domain of SITE_URL, e.g. "ataswg.com". */
export const DOMAIN = new URL(SITE_URL).hostname.replace(/^www\./, "");

export const site = {
  brand: "ATA",
  // The logo carries the English tagline; the owner approved showing it in both languages (28 Dec 2026).
  tagline: { en: "Makes Life Easier", ar: "نجعل الحياة أسهل" as string | null },
  legalName: {
    // Spelled exactly as on the licence ("MALAWNA"). The letterhead's "MALAWANA" is a typo.
    en: "AL TAQA AL MALAWNA GENERATORS & SWITCHGEAR SOLUTIONS (FZC)",
    ar: "الطاقة الملونة جينيريتورز اند سويتشجير سوليوشنز (ش.م.ح)",
  },
  legalForm: {
    en: "Free Zone Company with Limited Liability (FZC)",
    ar: "شركة منطقة حرة ذات مسؤولية محدودة (ش.م.ح)",
  },
  licence: {
    authority: { en: "SAIF Zone (Sharjah Airport International Free Zone)", ar: "المنطقة الحرة لمطار الشارقة الدولي (سيف زون)" },
    type: { en: "Commercial", ar: "تجارية" },
    number: "25442",
    activities: {
      en: ["Power Generation, Transmission & Distribution Equipment Trading", "Wires & Cables Trading"],
      ar: ["تجارة معدات توليد ونقل وتوزيع الطاقة", "تجارة الأسلاك والكابلات"],
    },
    incorporated: "2025-09-25",
    validTo: "2027-09-24",
    verifyUrl: "https://www.saif-zone.com",
  },
  address: {
    street: { en: "Saif Suite X4-57, SAIF Zone", ar: "سيف سويت X4-57، المنطقة الحرة لمطار الشارقة الدولي" },
    city: { en: "Sharjah", ar: "الشارقة" },
    country: { en: "United Arab Emirates", ar: "الإمارات العربية المتحدة" },
    countryCode: "AE",
    poBox: "120144",
    // SAIF Zone, next to Sharjah International Airport (public free-zone location, not a pin of the suite).
    geo: { lat: 25.3268, lng: 55.5161 },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=SAIF+Zone+Sharjah",
    mapEmbedUrl: "https://www.google.com/maps?q=SAIF%20Zone%2C%20Sharjah&output=embed",
  },
  phone: { display: "+971 50 940 3180", e164: "+971509403180" },
  // Owner, 28 Dec 2026: WhatsApp is on its own number (the phone line above is not on WhatsApp).
  whatsapp: { display: "+971 50 229 6962", e164: "+971502296962", confirmed: true },
  email: { general: `info@${DOMAIN}`, sales: `sales@${DOMAIN}` },
  trn: null as string | null, // [OWNER] show in footer only once issued
  // Owner, 28 Dec 2026: Monday to Saturday, 8 am to 8 pm (Sunday closed).
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "20:00" },
  ] as null | { days: string[]; opens: string; closes: string }[],
  gbpUrl: null as string | null, // [OWNER] Google Business Profile link
  sameAs: [] as string[], // social profiles, once created
  brands: [
    "LS",
    "EKF",
    "Eaton",
    "Schneider Electric",
    "ABB",
    "Legrand",
    "RR Kabel",
    "Cummins",
    "Kubota",
    "Perkins",
    "Baudouin",
    "Lister Petter",
    "Stamford",
    "Leroy-Somer",
  ],
  /**
   * Generating sets are offered under ATA's own model codes (ATA-C150 = Cummins engine, 150 kVA prime;
   * owner-approved 28 Dec 2026). ATA designs, supplies and integrates the set: engines and alternators are made by
   * the brands named, never "made by ATA". Warranty confirmed by the owner on the same date.
   */
  gensets: {
    ownModelCodes: true,
    warranty: { months: 12, hours: 1000, confirmed: "2026-12-28" },
  },
  /** Scope switches. Pages behind a false switch are not built, linked or listed in the sitemap. */
  scope: {
    // Owner, 28 Dec 2026: panels are built in-house. The licence is Commercial (trading only), so the wording stays
    // "design, supply and integration" until a manufacturing/industrial activity is added to it; then set true.
    manufacturing: false,
    // Owner, 30 Dec 2026 ("احنا بنجمع"): panels are assembled in-house, so copy may say "design, supply and assembly";
    // "manufacture" still waits for the licence (manufacturing above).
    assembly: true,
    mvSwitchgear: false, // Owner, 28 Dec 2026: MV switchgear / RMU out of scope
    exportMarkets: ["Middle East", "Asia"] as string[], // Owner, 28 Dec 2026: regions served beyond the UAE
  },
} as const;

export const OWNER_PENDING: { key: string; question: string; resolved: boolean }[] = [
  // Owner supplied the logo (PNG, 2026-12-28); public/brand/logo*.svg are vector traces of it.
  { key: "logo", question: "Logo as SVG + exact brand colours", resolved: true },
  { key: "tagline.ar", question: "Approved Arabic tagline", resolved: site.tagline.ar !== null },
  { key: "whatsapp", question: "WhatsApp number", resolved: site.whatsapp.confirmed },
  {
    key: "domain",
    question: "New domain (ataswg.com is closed): set NEXT_PUBLIC_SITE_URL, create the info@/sales@ mailboxes, rebuild the datasheets",
    resolved: Boolean(process.env.NEXT_PUBLIC_SITE_URL) && DOMAIN !== "ataswg.com",
  },
  { key: "hours", question: "Working hours", resolved: site.hours !== null },
  { key: "trn", question: "TRN (footer, once issued)", resolved: site.trn !== null },
  { key: "gbp", question: "Google Business Profile for ATA", resolved: site.gbpUrl !== null },
  { key: "ga4", question: "GA4 property for ATA (set NEXT_PUBLIC_GA4_ID) or launch without GA4", resolved: Boolean(process.env.NEXT_PUBLIC_GA4_ID) },
  { key: "manufacturing", question: "Add a manufacturing activity to the licence (panels are built in-house), then set scope.manufacturing", resolved: site.scope.manufacturing },
  { key: "mv", question: "MV switchgear / RMU in scope?", resolved: true },
  { key: "markets", question: "Export markets", resolved: site.scope.exportMarkets.length > 0 },
  { key: "brand-letters", question: "Distributor / authorisation letters for any brand", resolved: false },
  { key: "photos", question: "Real photos of panels, cable deliveries and projects", resolved: false },
  { key: "sla", question: "Reply-time wording on form success screens", resolved: false },
  { key: "owners-about", question: "Owner names on About page: yes/no", resolved: false },
  { key: "cross-link", question: "Cross-link with sister company site: yes/no (default no)", resolved: false },
  { key: "email-provider", question: "Email provider for notifications (Resend/SMTP)", resolved: Boolean(process.env.RESEND_API_KEY) },
  // Owner confirmed separate projects (28 Dec 2026); resolved once this site's Supabase env is set.
  { key: "infra", question: "Supabase + Vercel env for this site (separate from the sister site)", resolved: Boolean(process.env.SUPABASE_URL) },
];

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp.e164.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const telLink = `tel:${site.phone.e164}`;

const DAY_AR: Record<string, string> = {
  Monday: "الاثنين", Tuesday: "الثلاثاء", Wednesday: "الأربعاء", Thursday: "الخميس", Friday: "الجمعة", Saturday: "السبت", Sunday: "الأحد",
};

/** "Monday to Saturday, 8:00 am – 8:00 pm" / "من الاثنين إلى السبت، 8:00 ص – 8:00 م"; null until hours are set. */
export function hoursText(locale: "en" | "ar"): string | null {
  if (!site.hours) return null;
  const ar = locale === "ar";
  const time = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? (ar ? "ص" : "am") : ar ? "م" : "pm"}`;
  };
  return site.hours
    .map(({ days, opens, closes }) => {
      const [first, last] = [days[0], days[days.length - 1]];
      const span = days.length === 1 ? (ar ? DAY_AR[first] : first) : ar ? `من ${DAY_AR[first]} إلى ${DAY_AR[last]}` : `${first} to ${last}`;
      return `${span}${ar ? "، " : ", "}${time(opens)} – ${time(closes)}`;
    })
    .join(ar ? "؛ " : "; ");
}
