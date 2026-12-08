"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
const COOKIE = "ata_utm";

/**
 * One small client island for the whole site:
 * 1. First visit: store UTM/gclid/fbclid + landing page + referrer in a 90-day cookie.
 * 2. Clicks on a[data-track]: log via sendBeacon (non-blocking), then follow the link.
 *    WhatsApp links get the current page title + URL in the pre-filled message.
 */
export function Tracker({ locale, waTemplate }: { locale: string; waTemplate: string }) {
  useEffect(() => {
    if (!document.cookie.includes(`${COOKIE}=`)) {
      const q = new URLSearchParams(location.search);
      const data: Record<string, string> = {};
      for (const k of UTM_KEYS) {
        const v = q.get(k);
        if (v) data[k] = v.slice(0, 200);
      }
      data.landing = location.pathname.slice(0, 200);
      if (document.referrer && !document.referrer.startsWith(location.origin)) data.referrer = document.referrer.slice(0, 200);
      data.ts = new Date().toISOString();
      document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(data))}; Max-Age=${90 * 86400}; Path=/; SameSite=Lax; Secure`;
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[data-track]") as HTMLAnchorElement | null;
      if (!a) return;
      const type = a.dataset.track;
      if (type === "whatsapp") {
        const title = document.title.replace(/\s*\|\s*ATA$/, "");
        const text = waTemplate.replace("{title}", title).replace("{url}", location.href.split("#")[0]);
        const url = new URL(a.href);
        url.searchParams.set("text", text);
        a.href = url.toString();
      }
      const body = JSON.stringify({ type, label: a.dataset.label ?? "", page: location.pathname, locale });
      navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }));
      // GA4 (only after consent): one event for every call / WhatsApp / email click.
      trackEvent("contact_click", { method: type ?? "", label: a.dataset.label ?? "" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [locale, waTemplate]);

  return null;
}
