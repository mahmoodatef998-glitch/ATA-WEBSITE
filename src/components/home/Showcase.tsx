"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Slide = { key: string; tab: string; panel: ReactNode };

/**
 * Product showcase: auto-advances every 3 s, pauses on hover/focus and when the user
 * prefers reduced motion. Panels are server-rendered; this island only switches them.
 */
export function Showcase({ slides, label, pauseLabel, playLabel }: { slides: Slide[]; label: string; pauseLabel: string; playLabel: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setUserPaused(true);
  }, []);

  useEffect(() => {
    if (paused || userPaused) return;
    const h = setInterval(() => setI((n) => (n + 1) % slides.length), 3000);
    return () => clearInterval(h);
  }, [paused, userPaused, slides.length]);

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !root.current?.contains(e.relatedTarget as Node) && setPaused(false)}
      className="grid gap-4 lg:grid-cols-[16rem_1fr]"
    >
      <div className="flex min-w-0 gap-2 lg:flex-col">
        <div className="flex min-w-0 gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" role="tablist" aria-label={label}>
          {slides.map((s, n) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              id={`sc-tab-${s.key}`}
              aria-selected={n === i}
              aria-controls={`sc-panel-${s.key}`}
              onClick={() => setI(n)}
              className={cn(
                "relative min-h-11 shrink-0 overflow-hidden rounded-lg border px-4 py-2 text-start text-sm font-semibold transition",
                n === i ? "border-brand-500 bg-elevated text-heading shadow-sm" : "border-transparent text-muted hover:text-fg",
              )}
            >
              {s.tab}
              {n === i && !paused && !userPaused && <span key={i} className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-progress bg-volt-400 rtl:origin-right" aria-hidden="true" />}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setUserPaused((p) => !p)} className="min-h-11 shrink-0 px-4 text-start text-xs text-muted underline">
          {userPaused ? playLabel : pauseLabel}
        </button>
      </div>
      {slides.map((s, n) => (
        <div key={s.key} id={`sc-panel-${s.key}`} role="tabpanel" aria-labelledby={`sc-tab-${s.key}`} hidden={n !== i} className="animate-rise">
          {s.panel}
        </div>
      ))}
    </div>
  );
}
