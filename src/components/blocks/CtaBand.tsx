import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container, Words, buttonClass } from "@/components/ui/primitives";
import { PhoneIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site, telLink, waLink } from "@/lib/site";

/**
 * Closing call to action. Motion (motion.css): the band scales in, the heading arrives word by word,
 * a circuit trace draws itself with current running along it, and two soft shapes morph behind.
 * With GSAP (scenes.ts "cta") the trace is drawn by the scroll instead, then the current switches on.
 */
export async function CtaBand({ locale, label = "cta-band" }: { locale: Locale; label?: string }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  return (
    <section className="mt-16">
      <Container>
        <div data-reveal="scale" data-live data-scene="cta" className="cta-band relative overflow-hidden rounded-2xl px-6 py-10 text-white sm:px-10 sm:py-12">
          <span className="blob -end-16 -top-20 h-64 w-64" aria-hidden="true" />
          <span className="blob -bottom-24 end-40 h-48 w-48 [animation-delay:-6s]" aria-hidden="true" />
          <svg
            viewBox="0 0 420 200"
            data-scrub-draw
            className="art-draw pointer-events-none absolute end-0 bottom-0 hidden h-full w-auto text-brand-300/35 md:block rtl:-scale-x-100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            style={{ "--draw-delay": "0.3s", "--draw-dur": "2.2s" } as CSSProperties}
          >
            <path d="M20 170h110l40-40h90l40-40h100" />
            <path d="M170 130v50M260 130v50M300 90V20" />
            <circle cx="130" cy="170" r="5" />
            <circle cx="300" cy="90" r="5" />
            <rect x="240" y="116" width="40" height="28" rx="3" />
            <g className="flow" style={{ "--flow-delay": "2.4s" } as CSSProperties}>
              <path d="M20 170h110l40-40h90l40-40h100" />
            </g>
          </svg>
          <div className="relative max-w-2xl">
            <h2 data-reveal="words" className="split text-2xl font-bold sm:text-3xl">
              <Words text={t("finalHeading")} />
            </h2>
            <p className="mt-3 text-slate-300">{t("finalBody")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/request-quote" data-magnetic className={buttonClass("primary", "bg-volt-400 text-brand-900 hover:brightness-105")}>
                <UploadIcon className="h-4 w-4" />
                {t("sendBoq")}
              </Link>
              <a href={waLink()} data-track="whatsapp" data-label={label} rel="nofollow noopener" target="_blank" data-magnetic className={buttonClass("whatsapp")}>
                <WhatsAppIcon className="h-4 w-4" />
                {t("whatsapp")}
              </a>
              <a href={telLink} data-track="call" data-label={label} className={buttonClass("secondary", "border-white/30 bg-transparent text-white hover:border-white/60")} dir="ltr">
                <PhoneIcon className="h-4 w-4" />
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
