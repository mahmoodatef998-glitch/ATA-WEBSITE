import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { assertLocale, metaFor } from "@/lib/meta";
import { contact } from "@/content/static";
import { pageMeta } from "@/content/pages";
import { Container } from "@/components/ui/primitives";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PageHero } from "@/components/blocks/PageHero";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { RelatedLinks } from "@/components/blocks/RelatedLinks";
import { JsonLd } from "@/components/blocks/JsonLd";
import { MapFacade } from "@/components/blocks/MapFacade";
import { LeadForm } from "@/components/forms/LeadForm";
import { getPathname } from "@/i18n/navigation";
import { hoursText, site, telLink, waLink } from "@/lib/site";
import { urlFor, webPageLd } from "@/lib/seo";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, "/contact");
}

export default async function Contact({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const c = contact[locale];
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const a = site.address;
  const hours = hoursText(locale);
  const card = "flex items-start gap-3 rounded-card border border-border bg-elevated p-4 transition hover:border-brand-500";

  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: tn("home"), path: "/" }, { name: tn("contact"), path: "/contact" }]} h1={c.h1} intro={c.intro} />
      <Container className="mt-8"><TrustStrip locale={locale} /></Container>
      <Container className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-3">
          <a href={telLink} data-track="call" data-label="contact" className={card}>
            <PhoneIcon className="mt-0.5 h-5 w-5 text-brand-500" />
            <span><span className="block text-sm text-muted">{c.labels.phone}</span><span dir="ltr" className="font-semibold">{site.phone.display}</span></span>
          </a>
          <a href={waLink()} data-track="whatsapp" data-label="contact" target="_blank" rel="nofollow noopener" className={card}>
            <WhatsAppIcon className="mt-0.5 h-5 w-5 text-[#0E7A3E] dark:text-[#4ADE80]" />
            <span><span className="block text-sm text-muted">{c.labels.whatsapp}</span><span dir="ltr" className="font-semibold">{site.whatsapp.display}</span></span>
          </a>
          <a href={`mailto:${site.email.sales}`} className={card}>
            <MailIcon className="mt-0.5 h-5 w-5 text-brand-500" />
            <span><span className="block text-sm text-muted">{c.labels.sales}</span><span dir="ltr" className="font-semibold">{site.email.sales}</span></span>
          </a>
          <a href={`mailto:${site.email.general}`} className={card}>
            <MailIcon className="mt-0.5 h-5 w-5 text-brand-500" />
            <span><span className="block text-sm text-muted">{c.labels.info}</span><span dir="ltr" className="font-semibold">{site.email.general}</span></span>
          </a>
          <div className={card}>
            <PinIcon className="mt-0.5 h-5 w-5 text-brand-500" />
            <address className="not-italic">
              <span className="block text-sm text-muted">{c.labels.address}</span>
              <span className="font-semibold">{a.street[locale]}, {a.city[locale]}, {a.country[locale]}</span>
              <span className="block text-sm">{locale === "ar" ? "ص.ب" : "P.O. Box"} {a.poBox}</span>
            </address>
          </div>
          {hours && (
            <div className={card}>
              <ClockIcon className="mt-0.5 h-5 w-5 text-brand-500" />
              <span><span className="block text-sm text-muted">{c.labels.hours}</span><span className="font-semibold">{hours}</span></span>
            </div>
          )}
          {site.gbpUrl && (
            <a href={site.gbpUrl} target="_blank" rel="noopener" className={card}>
              <PinIcon className="mt-0.5 h-5 w-5 text-brand-500" />
              <span><span className="block text-sm text-muted">{c.labels.gbp}</span><span className="font-semibold">{c.labels.gbpLink}</span></span>
            </a>
          )}
          <MapFacade src={a.mapEmbedUrl} title={`${site.brand} · SAIF Zone`} loadLabel={c.mapLoad} note={c.mapNote} />
        </div>
        <section aria-labelledby="form-h" className="rounded-card border border-border bg-elevated p-5 sm:p-6">
          <h2 id="form-h" className="text-xl font-bold text-heading">{c.formHeading}</h2>
          <div className="mt-4">
            <LeadForm formType="contact" whatsappHref={waLink()} privacyHref={getPathname({ locale, href: "/privacy" })} />
          </div>
        </section>
      </Container>
      <Container>
        <FaqBlock heading={tc("faq")} faqs={c.faqs} />
        <RelatedLinks
          heading={tc("related")}
          links={[
            { href: "/request-quote", label: pageMeta.rfq[locale].title },
            { href: "/switchgear", label: tn("switchgear") },
            { href: "/cables", label: tn("cables") },
            { href: "/about", label: tn("about") },
          ]}
        />
      </Container>
      <JsonLd data={webPageLd({ url: urlFor(locale, "/contact"), name: c.h1, description: pageMeta.contact[locale].description, locale })} />
    </>
  );
}
