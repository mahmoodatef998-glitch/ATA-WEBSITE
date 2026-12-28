import Image from "next/image";
import { site } from "@/lib/site";

/** Official ATA logo (vector trace of the owner's file; the wordmark is white in logo-on-dark.svg). */
const W = 2260;
const H = 1795;
const ALT = `${site.brand}, ${site.tagline.en}`;

/**
 * `auto`: dark wordmark on light pages, white wordmark in dark mode. `dark`: always the white wordmark
 * (for navy surfaces such as the footer). `eager` for the header, where the logo is above the fold.
 */
export function Logo({ variant = "auto", eager = false, className = "h-15 w-auto" }: { variant?: "auto" | "dark"; eager?: boolean; className?: string }) {
  const img = (src: string, cls: string, now: boolean) => (
    <Image src={src} alt={ALT} width={W} height={H} unoptimized loading={now ? "eager" : "lazy"} className={`${className} ${cls}`} />
  );
  if (variant === "dark") return img("/brand/logo-on-dark.svg", "block", eager);
  // The dark-mode copy is display:none in light mode; lazy keeps the browser from fetching it until it shows.
  return (
    <>
      {img("/brand/logo.svg", "block dark:hidden", eager)}
      {img("/brand/logo-on-dark.svg", "hidden dark:block", false)}
    </>
  );
}
