"use client";

import { useState } from "react";
import { PinIcon } from "@/components/ui/icons";

/** Click-to-load map: no Google request (or cookies) until the visitor asks for it. */
export function MapFacade({ src, title, loadLabel, note }: { src: string; title: string; loadLabel: string; note: string }) {
  const [on, setOn] = useState(false);
  if (on) return <iframe src={src} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-72 w-full rounded-card border border-border" />;
  return (
    <button type="button" onClick={() => setOn(true)} className="flex h-72 w-full flex-col items-center justify-center gap-2 rounded-card border border-dashed border-border bg-surface text-center hover:border-brand-500">
      <PinIcon className="h-8 w-8 text-brand-500" />
      <span className="font-semibold text-primary">{loadLabel}</span>
      <span className="max-w-xs text-xs text-muted">{note}</span>
    </button>
  );
}
