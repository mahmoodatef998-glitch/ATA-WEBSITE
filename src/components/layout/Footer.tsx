import { getTranslations } from "next-intl/server";
import { GA4_ID } from "@/lib/analytics";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container } from "@/components/ui/primitives";
import { Logo } from "./Logo";
import { generatorLinks, switchgearLinks } from "@/lib/nav";
import { hoursText, site, telLink, waLink } from "@/lib/site";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const n = await getTranslations({ locale, namespace: "nav" });
  const c = await getTranslations({ locale, namespace: "common" });
  const k = await getTranslations({ locale, namespace: "consent" });
  const a = site.address;
  const col = "text-sm text-slate-300 transition-colors hover:text-white";

  return (
    <footer className="mt-16 bg-brand-900 pb-24 text-slate-200 md:pb-0">
      <Container data-stagger="rise" className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <Logo variant="dark" className="h-24 w-auto" />
          <p className="mt-4 text-sm leading-relaxed text-slate-300">{site.legalName[locale]}</p>
          <p className="mt-2 text-xs text-slate-400">{t("licence", { number: site.licence.number })}</p>
          {site.trn && <p className="mt-1 text-xs text-slate-400">{t("trn", { trn: site.trn })}</p>}
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-white">{n("generatorsLong")}</h2>
          <ul className="space-y-2">
            {generatorLinks(locale).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={col}>{l.label}</Link>
              </li>
            ))}
            <li><Link href="/generators" className={col}>{n("allGenerators")}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-white">{n("switchgear")}</h2>
          <ul className="space-y-2">
            {switchgearLinks(locale).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={col}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-white">{n("more")}</h2>
          <ul className="space-y-2">
            <li><Link href="/cables" className={col}>{n("cables")}</Link></li>
            <li><Link href="/components" className={col}>{n("components")}</Link></li>
            <li><Link href="/brands" className={col}>{n("brands")}</Link></li>
            <li><Link href="/industries" className={col}>{n("industries")}</Link></li>
            <li><Link href="/locations" className={col}>{n("locations")}</Link></li>
          </ul>
          <h2 className="mt-6 mb-3 text-sm font-bold text-white">{n("tools")}</h2>
          <ul className="space-y-2">
            <li><Link href="/tools/cable-size-calculator" className={col}>{n("cableCalc")}</Link></li>
            <li><Link href="/tools/panel-rfq-builder" className={col}>{n("panelBuilder")}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold text-white">{t("contact")}</h2>
          <address className="space-y-2 text-sm not-italic text-slate-300">
            <p>{a.street[locale]}<br />{a.city[locale]}{locale === "ar" ? "، " : ", "}{a.country[locale]}<br />{t("poBox", { box: a.poBox })}</p>
            <p><a href={telLink} data-track="call" data-label="footer" className="hover:text-white" dir="ltr">{site.phone.display}</a></p>
            <p><a href={waLink()} data-track="whatsapp" data-label="footer" rel="nofollow noopener" target="_blank" className="hover:text-white">WhatsApp <span dir="ltr">{site.whatsapp.display}</span></a></p>
            {hoursText(locale) && <p>{hoursText(locale)}</p>}
            <p><a href={`mailto:${site.email.general}`} className="hover:text-white">{site.email.general}</a></p>
            <p><a href={`mailto:${site.email.sales}`} className="hover:text-white">{site.email.sales}</a></p>
            {site.gbpUrl && <p><a href={site.gbpUrl} target="_blank" rel="noopener" className="hover:text-white">{t("gbp")}</a></p>}
          </address>
          <ul className="mt-6 space-y-2">
            <li><Link href="/about" className={col}>{n("about")}</Link></li>
            <li><Link href="/news" className={col}>{n("news")}</Link></li>
            <li><Link href="/contact" className={col}>{n("contact")}</Link></li>
            <li><Link href="/request-quote" className={col}>{n("rfq")}</Link></li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("rights", { year: new Date().getFullYear(), name: site.brand })} {c("trademarks")}</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">{t("privacy")}</Link>
            <Link href="/terms" className="hover:text-white">{t("terms")}</Link>
            {GA4_ID && (
              <button type="button" data-consent-open className="hover:text-white">
                {k("settings")}
              </button>
            )}
          </p>
        </Container>
      </div>
    </footer>
  );
}
