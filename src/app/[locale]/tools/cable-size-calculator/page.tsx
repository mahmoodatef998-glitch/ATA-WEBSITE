import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { assertLocale, metaFor } from "@/lib/meta";
import { cableCalcPage } from "@/content/static";
import { pageMeta } from "@/content/pages";
import { Container } from "@/components/ui/primitives";
import { PageHero, Prose } from "@/components/blocks/PageHero";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { RelatedLinks } from "@/components/blocks/RelatedLinks";
import { CtaBand } from "@/components/blocks/CtaBand";
import { JsonLd } from "@/components/blocks/JsonLd";
import { CableCalculator } from "@/components/tools/CableCalculator";
import { getPathname } from "@/i18n/navigation";
import { SITE_URL, waLink } from "@/lib/site";
import { topicLabel } from "@/lib/nav";
import { urlFor, webPageLd } from "@/lib/seo";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, "/tools/cable-size-calculator");
}

export default async function CableCalcPage({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const c = cableCalcPage[locale];
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const m = await getMessages();
  const path = "/tools/cable-size-calculator";

  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: tn("home"), path: "/" }, { name: tn("cableCalc"), path }]} eyebrow={tn("tools")} h1={c.h1} intro={c.intro} />
      <Container className="mt-8"><TrustStrip locale={locale} /></Container>
      <Container className="mt-8">
        <NextIntlClientProvider messages={{ form: m.form, calc: m.calc } as typeof m}>
          <CableCalculator whatsappHref={waLink()} privacyHref={getPathname({ locale, href: "/privacy" })} />
        </NextIntlClientProvider>
      </Container>
      <Container className="mt-12">
        <Prose sections={c.sections} />
        <FaqBlock heading={tc("faq")} faqs={c.faqs} />
        <RelatedLinks
          heading={tc("related")}
          links={[
            { href: "/cables", label: tn("cables") },
            { href: "/cables/lv-power-cables", label: topicLabel("/cables/lv-power-cables", locale) },
            { href: "/cables/armoured-cables", label: topicLabel("/cables/armoured-cables", locale) },
            { href: "/tools/panel-rfq-builder", label: pageMeta.panelBuilder[locale].title },
            { href: "/request-quote", label: pageMeta.rfq[locale].title },
          ]}
        />
      </Container>
      <CtaBand locale={locale} label="calculator" />
      <JsonLd
        data={[
          webPageLd({ url: urlFor(locale, path), name: c.h1, description: pageMeta.cableCalc[locale].description, locale }),
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: pageMeta.cableCalc[locale].title,
            url: urlFor(locale, path),
            applicationCategory: "EngineeringApplication",
            operatingSystem: "Any",
            isAccessibleForFree: true,
            inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
            publisher: { "@id": `${SITE_URL}/#org` },
          },
        ]}
      />
    </>
  );
}
