import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { assertLocale, metaFor } from "@/lib/meta";
import { NEWS_PATH, newsPage } from "@/content/articles";
import { Container } from "@/components/ui/primitives";
import { PageHero } from "@/components/blocks/PageHero";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { ArticleCards } from "@/components/blocks/ArticleCards";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { RelatedLinks } from "@/components/blocks/RelatedLinks";
import { CtaBand } from "@/components/blocks/CtaBand";
import { JsonLd } from "@/components/blocks/JsonLd";
import { articleCards } from "@/lib/articles";
import { labelFor, summaryFor } from "@/lib/nav";
import { pageListLd, urlFor, webPageLd } from "@/lib/seo";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, NEWS_PATH);
}

const RELATED = [
  "/tools/cable-size-calculator",
  "/tools/panel-rfq-builder",
  "/switchgear",
  "/cables",
  "/request-quote",
];

export default async function News({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const c = newsPage[locale];
  const tn = await getTranslations({ locale, namespace: "nav" });
  const t = await getTranslations({ locale, namespace: "common" });
  const cards = await articleCards(locale);

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={[
          { name: tn("home"), path: "/" },
          { name: tn("news"), path: NEWS_PATH },
        ]}
        h1={c.h1}
        intro={c.intro}
      />
      <Container className="mt-8">
        <TrustStrip locale={locale} />
      </Container>
      <Container className="mt-10">
        {cards.length ? (
          <ArticleCards locale={locale} cards={cards} cta={t("readArticle")} />
        ) : (
          <p className="text-muted">{c.empty}</p>
        )}
      </Container>
      <Container className="max-w-4xl">
        <FaqBlock heading={t("faq")} faqs={c.faqs} />
        <RelatedLinks
          heading={t("related")}
          links={RELATED.map((href) => ({
            href,
            label: labelFor(href, locale),
            summary: summaryFor(href, locale),
          }))}
        />
      </Container>
      <CtaBand locale={locale} />
      <JsonLd
        data={[
          webPageLd({
            url: urlFor(locale, NEWS_PATH),
            name: c.h1,
            description: c.intro,
            locale,
          }),
          pageListLd(
            cards.map((a) => ({ name: a.title, url: urlFor(locale, a.href) })),
          ),
        ]}
      />
    </>
  );
}
