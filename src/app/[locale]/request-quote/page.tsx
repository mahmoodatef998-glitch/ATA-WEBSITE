import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { assertLocale, metaFor } from "@/lib/meta";
import { rfq } from "@/content/static";
import { pageMeta } from "@/content/pages";
import { Container } from "@/components/ui/primitives";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PageHero } from "@/components/blocks/PageHero";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { RelatedLinks } from "@/components/blocks/RelatedLinks";
import { JsonLd } from "@/components/blocks/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { getPathname } from "@/i18n/navigation";
import { site, telLink, waLink } from "@/lib/site";
import { urlFor, webPageLd } from "@/lib/seo";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, "/request-quote");
}

export default async function RequestQuote({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const c = rfq[locale];
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const tcta = await getTranslations({ locale, namespace: "cta" });

  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: tn("home"), path: "/" }, { name: tn("rfq"), path: "/request-quote" }]} h1={c.h1} intro={c.intro} />
      <Container className="mt-8"><TrustStrip locale={locale} /></Container>
      <Container className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="form-h" className="rounded-card border border-border bg-elevated p-5 sm:p-6">
          <h2 id="form-h" className="text-xl font-bold text-heading">{c.formHeading}</h2>
          <div className="mt-4">
            <LeadForm formType="rfq" withFiles whatsappHref={waLink()} privacyHref={getPathname({ locale, href: "/privacy" })} />
          </div>
        </section>
        <aside className="space-y-4">
          <section aria-labelledby="check-h" className="rounded-card border border-border border-s-4 border-s-volt-400 bg-surface p-5">
            <h2 id="check-h" className="text-lg font-bold text-heading">{c.checklistHeading}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {c.checklist.map((i) => (
                <li key={i} className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />{i}</li>
              ))}
            </ul>
          </section>
          <div className="flex flex-col gap-2">
            <a href={waLink()} data-track="whatsapp" data-label="rfq-aside" target="_blank" rel="nofollow noopener" className="flex min-h-11 items-center gap-2 rounded-lg border border-border bg-elevated px-4 font-semibold hover:border-brand-500">
              <WhatsAppIcon className="h-5 w-5 text-[#0E7A3E] dark:text-[#4ADE80]" /> {tcta("whatsapp")}
            </a>
            <a href={telLink} data-track="call" data-label="rfq-aside" className="flex min-h-11 items-center gap-2 rounded-lg border border-border bg-elevated px-4 font-semibold hover:border-brand-500">
              <PhoneIcon className="h-5 w-5 text-brand-500" /> <span dir="ltr">{site.phone.display}</span>
            </a>
          </div>
        </aside>
      </Container>
      <Container>
        <FaqBlock heading={tc("faq")} faqs={c.faqs} />
        <RelatedLinks
          heading={tc("related")}
          links={[
            { href: "/tools/panel-rfq-builder", label: pageMeta.panelBuilder[locale].title },
            { href: "/tools/cable-size-calculator", label: pageMeta.cableCalc[locale].title },
            { href: "/switchgear", label: tn("switchgear") },
            { href: "/cables", label: tn("cables") },
          ]}
        />
      </Container>
      <JsonLd data={webPageLd({ url: urlFor(locale, "/request-quote"), name: c.h1, description: pageMeta.rfq[locale].description, locale })} />
    </>
  );
}
