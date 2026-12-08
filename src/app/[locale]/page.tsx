import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { assertLocale, metaFor } from "@/lib/meta";
import { home } from "@/content/static";
import { switchgearTypes } from "@/content/switchgear";
import { cableTypes } from "@/content/cables";
import { Container, Eyebrow, Section, buttonClass } from "@/components/ui/primitives";
import { ArrowIcon, PinIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Art } from "@/components/art/Art";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { CtaBand } from "@/components/blocks/CtaBand";
import { JsonLd } from "@/components/blocks/JsonLd";
import { Showcase, type Slide } from "@/components/home/Showcase";
import { site, waLink } from "@/lib/site";
import { urlFor, webPageLd } from "@/lib/seo";
import { pageMeta } from "@/content/pages";
import { familyByKey } from "@/content/families";
import { ArticleCards } from "@/components/blocks/ArticleCards";
import { articleCards } from "@/lib/articles";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, "/");
}

export default async function Home({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const c = home[locale];
  const t = await getTranslations({ locale, namespace: "cta" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const ts = await getTranslations({ locale, namespace: "showcase" });
  const tp = await getTranslations({ locale, namespace: "pages" });
  const latest = await articleCards(locale, 3);

  const featured = [
    ...switchgearTypes.map((e) => ({ e, base: "/switchgear" })),
    ...cableTypes.slice(0, 3).map((e) => ({ e, base: "/cables" })),
  ];
  const slides: Slide[] = featured.map(({ e, base }) => {
    const p = e.content[locale];
    return {
      key: e.slug,
      tab: p.navLabel,
      panel: (
        <Link href={`${base}/${e.slug}`} className="group grid h-full items-center gap-6 rounded-card border border-border bg-elevated p-6 transition hover:border-brand-500 sm:grid-cols-[1fr_1.1fr]">
          <Art kind={e.art} className="mx-auto max-w-xs" />
          <div>
            <h3 className="text-2xl font-bold text-heading group-hover:text-primary">{p.navLabel}</h3>
            <p className="mt-2 text-muted">{p.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary">
              {tc("learnMore")} <ArrowIcon className="h-4 w-4" />
            </span>
          </div>
        </Link>
      ),
    };
  });

  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-border bg-surface">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(var(--color-brand-700)_1px,transparent_1px),linear-gradient(90deg,var(--color-brand-700)_1px,transparent_1px)] [background-size:32px_32px]" aria-hidden="true" />
        <Container className="relative grid items-center gap-10 py-12 lg:grid-cols-[1.25fr_1fr] lg:py-20">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request-quote" className={buttonClass("primary", "px-6 text-base")}>
                <UploadIcon className="h-5 w-5" />
                {t("sendBoq")}
              </Link>
              <a href={waLink()} data-track="whatsapp" data-label="home-hero" target="_blank" rel="nofollow noopener" className={buttonClass("whatsapp", "px-6 text-base")}>
                <WhatsAppIcon className="h-5 w-5" />
                {t("whatsapp")}
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-elevated p-6 shadow-sm">
            <Art kind="sld" />
          </div>
        </Container>
      </div>

      <Container className="mt-8">
        <TrustStrip locale={locale} />
      </Container>

      {/* Families */}
      <Section>
        <Container className="grid gap-4 md:grid-cols-2">
          {c.families.map((f, i) => (
            <Link key={f.href} href={f.href} className="group flex flex-col rounded-card border border-border bg-elevated p-6 transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md">
              <Art kind={i === 0 ? "panel" : "cable"} className="mb-4 h-28 w-auto self-start" />
              <h2 className="text-2xl font-bold text-heading group-hover:text-primary">{f.title}</h2>
              <p className="mt-2 text-muted">{f.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary">
                {tp("viewAll")} <ArrowIcon className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </Container>
      </Section>

      {/* Showcase */}
      <Section className="bg-surface">
        <Container>
          <h2 className="text-3xl font-bold text-heading">{c.showcaseHeading}</h2>
          <div className="mt-6">
            <Showcase slides={slides} label={ts("label")} pauseLabel={ts("pause")} playLabel={ts("play")} />
          </div>
        </Container>
      </Section>

      {/* How we work */}
      <Section>
        <Container>
          <h2 className="text-3xl font-bold text-heading">{c.stepsHeading}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-card border border-border bg-elevated p-5">
                <span className="text-sm font-bold text-volt-600 dark:text-volt-400">{tp("step", { n: i + 1 })}</span>
                <h3 className="mt-1 text-lg font-bold text-heading">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Brands */}
      <Section className="bg-surface">
        <Container>
          <h2 className="text-3xl font-bold text-heading">{c.brandsHeading}</h2>
          <p className="mt-3 max-w-3xl text-muted">{c.brandsBody}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {site.brands.map((b) => (
              <li key={b} dir="ltr" className="rounded-lg border border-border bg-elevated px-4 py-2 font-semibold">{b}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">{tc("trademarks")}</p>
        </Container>
      </Section>

      {/* Sectors */}
      <Section>
        <Container>
          <h2 className="text-3xl font-bold text-heading">{c.sectorsHeading}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {familyByKey("industries").entries.map((e) => (
              <li key={e.slug}>
                <Link href={`/industries/${e.slug}`} className="group block h-full rounded-card border border-border bg-elevated p-5 transition hover:border-brand-500">
                  <h3 className="font-bold text-heading group-hover:text-primary">{e.content[locale].navLabel}</h3>
                  <p className="mt-1 text-sm text-muted">{e.content[locale].summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Coverage + tools */}
      <Section className="bg-surface">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-heading">{c.coverageHeading}</h2>
            <p className="mt-3 text-muted">{c.coverageBody}</p>
            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {familyByKey("locations").entries.map((e) => (
                <li key={e.slug}>
                  <Link href={`/locations/${e.slug}`} className="flex min-h-11 items-center gap-2 rounded-lg border border-border bg-elevated px-3 py-2 text-sm font-semibold hover:border-brand-500 hover:text-primary">
                    <PinIcon className="h-4 w-4 shrink-0 text-brand-500" />
                    {e.content[locale].navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-heading">{c.toolsHeading}</h2>
            <ul className="mt-6 space-y-3">
              {c.tools.map((tl) => (
                <li key={tl.href}>
                  <Link href={tl.href} className="group flex items-start justify-between gap-4 rounded-card border border-border bg-elevated p-5 transition hover:border-brand-500">
                    <span>
                      <span className="block text-lg font-bold text-heading group-hover:text-primary">{tl.title}</span>
                      <span className="mt-1 block text-sm text-muted">{tl.body}</span>
                    </span>
                    <ArrowIcon className="mt-1 h-5 w-5 shrink-0 text-brand-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Latest articles */}
      {latest.length > 0 && (
        <Section>
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-heading">{tc("latestArticles")}</h2>
                <p className="mt-2 text-muted">{tc("latestIntro")}</p>
              </div>
              <Link href="/news" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
                {tc("allArticles")} <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8">
              <ArticleCards locale={locale} cards={latest} cta={tc("readArticle")} headingLevel={3} />
            </div>
          </Container>
        </Section>
      )}

      <Container>
        <FaqBlock heading={tc("faq")} faqs={c.faqs} />
      </Container>

      <CtaBand locale={locale} label="home" />
      <JsonLd data={webPageLd({ url: urlFor(locale, "/"), name: c.h1, description: pageMeta.home[locale].description, locale })} />
    </>
  );
}
