import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...p }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)} {...p} />;
}

export function Section({ className, ...p }: ComponentProps<"section">) {
  return <section className={cn("py-12 sm:py-16", className)} {...p} />;
}

const variants = {
  primary: "bg-primary text-primary-fg hover:brightness-110 shadow-sm",
  secondary: "border border-border bg-elevated text-fg hover:border-brand-500",
  whatsapp: "bg-[#128C4A] text-white hover:brightness-110 shadow-sm",
  ghost: "text-primary hover:underline",
} as const;

export const buttonClass = (variant: keyof typeof variants = "primary", className?: string) =>
  cn(
    "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition",
    variants[variant],
    className,
  );

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
      <span className="h-0.5 w-6 bg-volt-400" aria-hidden="true" />
      {children}
    </p>
  );
}
