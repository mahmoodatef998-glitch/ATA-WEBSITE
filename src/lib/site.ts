/**
 * Company facts. The ONLY place NAP (name, address, phone) and legal data live.
 * Source: SAIF Zone licence, MOA and letterhead. Do not add facts that are not on
 * those documents. Anything awaiting the owner is listed in OWNER_PENDING and
 * stays null until confirmed (`npm run check:launch` fails while any remain).
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ataswg.com").replace(/\/$/, "");

export const site = {
  brand: "ATA",
  tagline: { en: "Makes Life Easier", ar: null as string | null }, // [OWNER] approved Arabic tagline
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
  // [OWNER] confirm this number is on WhatsApp. Until then `confirmed` is false.
  whatsapp: { e164: "+971509403180", confirmed: false },
  email: { general: "info@ataswg.com", sales: "sales@ataswg.com" },
  trn: null as string | null, // [OWNER] show in footer only once issued
  hours: null as null | { days: string[]; opens: string; closes: string }[], // [OWNER]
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
    manufacturing: false, // [OWNER] true only with an industrial licence or named partner workshop
    mvSwitchgear: false, // [OWNER] RMU / 11 kV / 33 kV supply confirmed
    exportMarkets: [] as string[], // [OWNER] confirmed GCC/Africa markets
  },
} as const;

export const OWNER_PENDING: { key: string; question: string; resolved: boolean }[] = [
  // Owner supplied the logo (PNG, 2026-12-28); public/brand/logo*.svg are vector traces of it.
  { key: "logo", question: "Logo as SVG + exact brand colours", resolved: true },
  { key: "tagline.ar", question: "Approved Arabic tagline", resolved: site.tagline.ar !== null },
  { key: "whatsapp", question: "Confirm +971 50 940 3180 is on WhatsApp", resolved: site.whatsapp.confirmed },
  { key: "domain", question: "Canonical host: www.ataswg.com or ataswg.com (set NEXT_PUBLIC_SITE_URL)", resolved: Boolean(process.env.NEXT_PUBLIC_SITE_URL) },
  { key: "hours", question: "Working hours", resolved: site.hours !== null },
  { key: "trn", question: "TRN (footer, once issued)", resolved: site.trn !== null },
  { key: "gbp", question: "Google Business Profile for ATA", resolved: site.gbpUrl !== null },
  { key: "ga4", question: "GA4 property for ATA (set NEXT_PUBLIC_GA4_ID) or launch without GA4", resolved: Boolean(process.env.NEXT_PUBLIC_GA4_ID) },
  { key: "manufacturing", question: "Panels: in-house, partner workshop or traded only? (decides 'manufacturing' wording)", resolved: false },
  { key: "mv", question: "MV switchgear / RMU in scope?", resolved: false },
  { key: "markets", question: "Which GCC/Africa export markets?", resolved: false },
  { key: "brand-letters", question: "Distributor / authorisation letters for any brand", resolved: false },
  { key: "photos", question: "Real photos of panels, cable deliveries and projects", resolved: false },
  { key: "sla", question: "Reply-time wording on form success screens", resolved: false },
  { key: "owners-about", question: "Owner names on About page: yes/no", resolved: false },
  { key: "cross-link", question: "Cross-link with sister company site: yes/no (default no)", resolved: false },
  { key: "email-provider", question: "Email provider for notifications (Resend/SMTP)", resolved: Boolean(process.env.RESEND_API_KEY) },
  { key: "infra", question: "New Supabase + Vercel projects (separate from sister site)", resolved: Boolean(process.env.SUPABASE_URL) },
];

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp.e164.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const telLink = `tel:${site.phone.e164}`;
