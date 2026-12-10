/**
 * Analytics settings shared by server and client code.
 * GA4 runs only when NEXT_PUBLIC_GA4_ID is set [OWNER] AND the visitor accepts analytics cookies
 * (Consent Mode v2, basic: no Google tag loads before consent; ad storage is never granted).
 * Vercel Web Analytics is cookieless and aggregate, so it needs no consent banner.
 */
const id = process.env.NEXT_PUBLIC_GA4_ID?.trim();
export const GA4_ID = id && /^G-[A-Z0-9]{4,20}$/.test(id) ? id : null;

export const CONSENT_COOKIE = "ata_consent";
export const CONSENT_MAX_AGE = 180 * 86400;
export type Consent = "granted" | "denied";

/** GA4 hosts for the CSP (empty when GA4 is off). */
export const GA_CSP = GA4_ID
  ? {
      script: ["https://www.googletagmanager.com"],
      connect: ["https://*.google-analytics.com", "https://*.analytics.google.com", "https://*.googletagmanager.com"],
      img: ["https://*.google-analytics.com", "https://*.googletagmanager.com"],
    }
  : { script: [], connect: [], img: [] };

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Sends a GA4 event if (and only if) the visitor accepted analytics and the tag is loaded. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window !== "undefined") window.gtag?.("event", name, params);
}
