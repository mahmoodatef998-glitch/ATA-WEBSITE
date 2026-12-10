"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const KEEP = new Set(["utm_source", "utm_medium", "utm_campaign"]);

/** Cookieless page views. Query strings are dropped except campaign tags (no emails, refs or tokens in reports). */
function clean(e: BeforeSendEvent): BeforeSendEvent {
  const u = new URL(e.url);
  for (const k of [...u.searchParams.keys()]) if (!KEEP.has(k)) u.searchParams.delete(k);
  return { ...e, url: u.toString() };
}

export function VercelAnalytics() {
  return <Analytics beforeSend={clean} />;
}
