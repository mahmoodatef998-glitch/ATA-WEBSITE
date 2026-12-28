import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { assertLocale, metaFor } from "@/lib/meta";
import { about } from "@/content/static";
import { pageMeta } from "@/content/pages";
import { Container } from "@/components/ui/primitives";
import { ShieldIcon } from "@/components/ui/icons";
import { PageHero, Prose } from "@/components/blocks/PageHero";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { RelatedLinks } from "@/components/blocks/RelatedLinks";
import { CtaBand } from "@/components/blocks/CtaBand";
import { JsonLd } from "@/components/blocks/JsonLd";
import { site } from "@/lib/site";
import { urlFor, webPageLd } from "@/lib/seo";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, "/about");
}

export default async function About({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const c = about[locale];
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const a = site.address;
  const rows: [string, React.ReactNode][] = [
    [c.labels.legalName, <span key="n" className="font-semibold">{site.legalName.en}<br /><span dir="rtl" lang="ar">{site.legalName.ar}</span></span>],
    [c.labels.legalForm, site.legalForm[locale]],
    [c.labels.authority, site.licence.authority[locale]],
    [c.labels.type, site.licence.type[locale]],
    [c.labels.number, <span key="no" dir="ltr" className="font-mono font-semibold">{site.licence.number}</span>],
    [c.labels.activities, <ul key="act" className="list-disc ps-5">{site.licence.activities[locale].map((x) => <li key={x}>{x}</li>)}</ul>],
    [c.labels.address, `${a.street[locale]}, ${a.city[locale]}, ${a.country[locale]} · ${locale === "ar" ? "ص.ب" : "P.O. Box"} ${a.poBox}`],
  ];

  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: tn("home"), path: "/" }, { name: tn("about"), path: "/about" }]} h1={c.h1} intro={c.intro} />
      <Container className="mt-8"><TrustStrip locale={locale} /></Container>
      <Container data-scene="read" className="mt-4 grid gap-10 lg:grid-cols-[1fr_24rem]">
        <div className="min-w-0">
          <Prose sections={c.sections} />
          <FaqBlock heading={tc("faq")} faqs={c.faqs} />
          <RelatedLinks
            heading={tc("related")}
            links={[
              { href: "/switchgear", label: tn("switchgear") },
              { href: "/cables", label: tn("cables") },
              { href: "/request-quote", label: pageMeta.rfq[locale].title },
              { href: "/contact", label: tn("contact") },
            ]}
          />
        </div>
        <aside className="lg:pt-10">
          <section aria-labelledby="licence" className="rounded-card border border-border border-t-4 border-t-brand-700 bg-elevated p-5 lg:sticky lg:top-24">
            <h2 id="licence" className="flex items-center gap-2 text-lg font-bold text-heading">
              <ShieldIcon className="h-5 w-5 text-brand-500" />
              {c.licenceHeading}
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{k}</dt>
                  <dd className="mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={site.licence.verifyUrl} target="_blank" rel="noopener nofollow" className="mt-4 inline-block text-sm font-semibold text-primary underline">{c.verify} ↗</a>
          </section>
        </aside>
      </Container>
      <CtaBand locale={locale} label="about" />
      <JsonLd data={webPageLd({ url: urlFor(locale, "/about"), name: c.h1, description: pageMeta.about[locale].description, locale })} />
    </>
  );
}
