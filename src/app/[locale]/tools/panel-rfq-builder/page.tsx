import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { assertLocale, metaFor } from "@/lib/meta";
import { panelBuilderPage } from "@/content/static";
import { pageMeta } from "@/content/pages";
import { Container } from "@/components/ui/primitives";
import { PageHero } from "@/components/blocks/PageHero";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { RelatedLinks } from "@/components/blocks/RelatedLinks";
import { JsonLd } from "@/components/blocks/JsonLd";
import { PanelBuilder } from "@/components/tools/PanelBuilder";
import { getPathname } from "@/i18n/navigation";
import { waLink } from "@/lib/site";
import { topicLabel } from "@/lib/nav";
import { urlFor, webPageLd } from "@/lib/seo";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, "/tools/panel-rfq-builder");
}

export default async function PanelBuilderPage({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const c = panelBuilderPage[locale];
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const m = await getMessages();
  const path = "/tools/panel-rfq-builder";

  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: tn("home"), path: "/" }, { name: tn("panelBuilder"), path }]} eyebrow={tn("tools")} h1={c.h1} intro={c.intro} />
      <Container className="mt-8"><TrustStrip locale={locale} /></Container>
      <Container className="mt-8">
        <NextIntlClientProvider messages={{ form: m.form, builder: m.builder } as typeof m}>
          <PanelBuilder whatsappHref={waLink()} privacyHref={getPathname({ locale, href: "/privacy" })} />
        </NextIntlClientProvider>
      </Container>
      <Container>
        <FaqBlock heading={tc("faq")} faqs={c.faqs} />
        <RelatedLinks
          heading={tc("related")}
          links={[
            { href: "/switchgear", label: tn("switchgear") },
            { href: "/switchgear/mdb", label: topicLabel("/switchgear/mdb", locale) },
            { href: "/switchgear/mcc", label: topicLabel("/switchgear/mcc", locale) },
            { href: "/tools/cable-size-calculator", label: pageMeta.cableCalc[locale].title },
            { href: "/request-quote", label: pageMeta.rfq[locale].title },
          ]}
        />
      </Container>
      <JsonLd data={webPageLd({ url: urlFor(locale, path), name: c.h1, description: pageMeta.panelBuilder[locale].description, locale })} />
    </>
  );
}
