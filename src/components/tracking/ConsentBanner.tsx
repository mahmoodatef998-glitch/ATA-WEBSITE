"use client";

import { useEffect, useState } from "react";
import { CONSENT_COOKIE, CONSENT_MAX_AGE, GA4_ID, type Consent } from "@/lib/analytics";
import { buttonClass } from "@/components/ui/primitives";

export type ConsentText = { label: string; body: string; accept: string; reject: string; privacy: string; privacyHref: string };

const readConsent = (): Consent | null => {
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(granted|denied)`));
  return m ? (m[1] as Consent) : null;
};

const writeConsent = (c: Consent) => {
  document.cookie = `${CONSENT_COOKIE}=${c}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax; Secure`;
};

/** Loads gtag.js after consent. Analytics storage granted; advertising storage and signals stay denied. */
function loadGa(id: string) {
  if (window.gtag) {
    window.gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  window.gtag("set", "ads_data_redaction", true);
  window.gtag("js", new Date());
  window.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

/** Consent withdrawn: stop analytics storage and remove the GA cookies already set. */
function revokeGa() {
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  const host = location.hostname.replace(/^www\./, "");
  for (const name of document.cookie.split("; ").map((c) => c.split("=")[0])) {
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of ["", `; Domain=${host}`, `; Domain=.${host}`]) document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
  }
}

/**
 * Shown only when GA4 is configured and the visitor has not chosen yet. "Cookie settings"
 * ([data-consent-open], in the footer) reopens it. Accept and reject are equally prominent.
 */
export function ConsentBanner({ text }: { text: ConsentText }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA4_ID) return;
    const c = readConsent();
    if (c === "granted") loadGa(GA4_ID);
    else if (c === null) setOpen(true);
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("[data-consent-open]")) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA4_ID || !open) return null;

  const choose = (c: Consent) => {
    writeConsent(c);
    setOpen(false);
    if (c === "granted") loadGa(GA4_ID!);
    else revokeGa();
  };

  return (
    <div role="region" aria-label={text.label} className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-card border border-border bg-elevated p-4 shadow-lg md:bottom-4">
      <p className="text-sm text-fg">
        {text.body}{" "}
        <a href={text.privacyHref} className="font-semibold text-primary underline">
          {text.privacy}
        </a>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("granted")} className={buttonClass("primary")}>
          {text.accept}
        </button>
        <button type="button" onClick={() => choose("denied")} className={buttonClass("secondary")}>
          {text.reject}
        </button>
      </div>
    </div>
  );
}
