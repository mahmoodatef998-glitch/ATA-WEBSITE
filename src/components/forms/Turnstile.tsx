"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, opts: object) => string; remove: (id: string) => void };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Cloudflare Turnstile, rendered only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. Script injection is allowed by CSP 'strict-dynamic'. */
export function Turnstile({ onToken, locale }: { onToken: (t: string) => void; locale: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!SITE_KEY || !ref.current) return;
    let id: string | undefined;
    const render = () => {
      if (ref.current && window.turnstile) id = window.turnstile.render(ref.current, { sitekey: SITE_KEY, language: locale, callback: onToken });
    };
    if (window.turnstile) render();
    else {
      const s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      s.onload = render;
      document.head.appendChild(s);
    }
    return () => {
      if (id && window.turnstile) window.turnstile.remove(id);
    };
  }, [onToken, locale]);
  return SITE_KEY ? <div ref={ref} className="min-h-[65px]" /> : null;
}

export const turnstileEnabled = Boolean(SITE_KEY);
