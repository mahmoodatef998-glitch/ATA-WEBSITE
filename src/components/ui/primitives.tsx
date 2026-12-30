import { Fragment, type CSSProperties, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { splitWords } from "@/lib/words";

export function Container({ className, ...p }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)} {...p} />;
}

export function Section({ className, ...p }: ComponentProps<"section">) {
  return <section className={cn("py-12 sm:py-16", className)} {...p} />;
}

/* Motion (src/app/motion.css): .btn = press + magnetic offset; .btn-solid = light sweep on hover;
   .btn-fill = outline button that fills from the bottom. */
const variants = {
  primary: "btn-solid bg-primary text-primary-fg hover:brightness-110 shadow-sm",
  secondary: "btn-fill border border-border bg-elevated text-fg hover:border-brand-500",
  whatsapp: "btn-solid bg-[#0E7A3E] text-white hover:brightness-110 shadow-sm",
  ghost: "text-primary hover:underline",
} as const;

export const buttonClass = (variant: keyof typeof variants = "primary", className?: string) =>
  cn(
    "btn inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold",
    variants[variant],
    className,
  );

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
      <span className="eyebrow-bar h-0.5 w-6 bg-volt-400" aria-hidden="true" />
      {children}
    </p>
  );
}

/**
 * A heading's words as spans for the word-by-word reveal: `.split-in` on the parent plays it on load,
 * `data-reveal="words"` when it scrolls in. Text and spaces are unchanged for readers and crawlers.
 */
export function Words({ text }: { text: string }) {
  const words = splitWords(text);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={`${i}-${w}`}>
          <span className="w" style={{ "--i": i } as CSSProperties}>
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** Inline CSS custom properties (animation delays and offsets) without casts at every call site. */
export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;
