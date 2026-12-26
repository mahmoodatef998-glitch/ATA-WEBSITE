import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { CheckIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";

/** Facts only (section 7 of the brief). */
export async function TrustStrip({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "trust" });
  const items = [t("licensed", { number: site.licence.number }), t("brands"), t("supply"), t("bilingual")];
  return (
    // Usually just under a hero, so it arrives on a timer (motion.css .hero-in), not on scroll.
    <ul className="hero-in grid gap-x-6 gap-y-2 rounded-card border border-border bg-surface p-4 text-sm sm:grid-cols-2 lg:grid-cols-4" style={{ "--d": "560ms" } as CSSProperties}>
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2">
          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}
