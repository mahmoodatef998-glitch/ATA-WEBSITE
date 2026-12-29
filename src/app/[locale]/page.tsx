import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { assertLocale, metaFor } from "@/lib/meta";
import { home } from "@/content/static";
import { switchgearTypes } from "@/content/switchgear";
import { cableTypes } from "@/content/cables";
import { engineFamilies } from "@/content/generators";
import { ENGINE_FAMILIES, gensets } from "@/lib/gensets";
import { Container, Section, Words, buttonClass, vars } from "@/components/ui/primitives";
import { ArrowIcon, PinIcon, UploadIcon } from "@/components/ui/icons";
import { Art } from "@/components/art/Art";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { CtaBand } from "@/components/blocks/CtaBand";
import { JsonLd } from "@/components/blocks/JsonLd";
import { Showcase, type Slide } from "@/components/home/Showcase";
import { GensetHero } from "@/components/home/GensetHero";
import { site } from "@/lib/site";
import { urlFor, webPageLd } from "@/lib/seo";
import { pageMeta } from "@/content/pages";
import { familyByKey } from "@/content/families";
import { ArticleCards } from "@/components/blocks/ArticleCards";
import { articleCards } from "@/lib/articles";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, "/");
}

/*
 * Motion map (src/app/motion.css):
 * hero        load sequence: header → eyebrow → H1 words (blur to sharp) → intro → CTAs while the set pops in
 *             on its navy board; on screens ≥ 1024 × 640 the stage stays pinned and the scroll builds the set in
 *             3D, part by part, then shows its real size and a model picker (GensetHero.tsx, scene "genset");
 *             elsewhere a light drift, the picker card, the parts as cards and a button that plays the 3D build
 * counters    count up from zero as they enter (numbers come from the catalogue and site.ts)
 * products    staggered entrance, drawing draws in, 3D tilt + pointer spotlight + lift + art zoom
 * showcase    heading blur-in; each tab change crossfades the panel and redraws its drawing
 * process     sticky intro while the steps scroll; connector fills with scroll; steps light up
 * brands      continuous marquee (pause button; static list under reduced motion)
 * sectors…    staggered cards and chips; FAQ accordion eases open; CTA band with morphing shapes
 * GSAP scenes  (data-scene, src/components/motion/scenes.ts, loaded on idle) add scrubbed hero depth,
 *             the scroll-drawn process story and a velocity-reactive marquee in every browser
 */
export default async function Home({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const c = home[locale];
  const t = await getTranslations({ locale, namespace: "cta" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const ts = await getTranslations({ locale, namespace: "showcase" });
  const tp = await getTranslations({ locale, namespace: "pages" });
  const latest = await articleCards(locale, 3);

  // Generators first, then the generator-side panels and MDB family, then two cable lines.
  const featured = [
    ...engineFamilies.map((e) => ({ e, base: "/generators" })),
    ...switchgearTypes.slice(0, 6).map((e) => ({ e, base: "/switchgear" })),
    ...cableTypes.slice(0, 2).map((e) => ({ e, base: "/cables" })),
  ];
  const slides: Slide[] = featured.map(({ e, base }) => {
    const p = e.content[locale];
    return {
      key: e.slug,
      tab: p.navLabel,
      panel: (
        <Link href={`${base}/${e.slug}`} className="card-fx group grid h-full items-center gap-6 overflow-hidden rounded-card border border-border bg-elevated p-6 sm:grid-cols-[1fr_1.1fr]">
          <Art kind={e.art} draw className="card-art mx-auto max-w-xs" style={vars({ "--draw-dur": "1.4s" })} />
          <div>
            <h3 className="text-2xl font-bold text-heading group-hover:text-primary">{p.navLabel}</h3>
            <p className="mt-2 text-muted">{p.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary">
              {tc("learnMore")} <ArrowIcon className="nudge h-4 w-4" />
            </span>
          </div>
        </Link>
      ),
    };
  });

  const stats = [
    { n: gensets.length, label: c.stats.models },
    { n: ENGINE_FAMILIES.length, label: c.stats.engines },
    { n: switchgearTypes.length, label: c.stats.switchgear },
    { n: site.brands.length, label: c.stats.brands },
  ];

  return (
    <>
      {/* Hero: an ATA set built in 3D by the scroll on large screens, then any model at its real size (GensetHero.tsx). */}
      <GensetHero locale={locale} copy={c} cta={{ sendBoq: t("sendBoq"), whatsapp: t("whatsapp") }} />

      {/* Counters, overlapping the hero edge */}
      <Container className="relative z-10 -mt-10">
        <dl data-stagger="rise" className="grid grid-cols-2 gap-x-6 gap-y-6 rounded-2xl border border-border bg-elevated p-6 shadow-[0_24px_60px_-40px_rgb(11_37_69/0.55)] sm:p-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm leading-snug text-muted">{s.label}</dt>
              <dd className="text-4xl font-extrabold tracking-tight text-heading tabular-nums sm:text-5xl">
                <span data-count={s.n}>{s.n}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="mt-6">
        <TrustStrip locale={locale} />
      </Container>

      {/* Families: the two product lines */}
      <Section>
        <Container>
          <div data-stagger data-scene="depth" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.families.map((f, i) => (
              <Link
                key={f.href}
                href={f.href}
                data-tilt
                className="card-fx group flex flex-col overflow-hidden rounded-card border border-border bg-elevated p-6 sm:p-8"
              >
                <div data-depth className="mb-5 flex h-32 items-end">
                  <Art kind={f.art} draw className="card-art h-32 w-auto" style={vars({ "--draw-delay": `${0.25 + i * 0.15}s` })} />
                </div>
                <h2 className="text-2xl font-bold text-heading group-hover:text-primary">{f.title}</h2>
                <p className="mt-2 text-muted">{f.body}</p>
                <span className="mt-5 inline-flex items-center gap-1 font-semibold text-primary">
                  {tp("viewAll")} <ArrowIcon className="nudge h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Showcase */}
      <Section className="bg-surface">
        <Container>
          <h2 data-reveal="blur" className="text-3xl font-bold text-heading sm:text-4xl">
            {c.showcaseHeading}
          </h2>
          <div data-reveal className="mt-8">
            <Showcase slides={slides} label={ts("label")} pauseLabel={ts("pause")} playLabel={ts("play")} />
          </div>
        </Container>
      </Section>

      {/* How we work: sticky intro, steps scroll past a connector that fills */}
      <Section>
        <Container data-scene="process" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 data-reveal="words" className="split text-3xl font-bold text-heading sm:text-4xl">
              <Words text={c.stepsHeading} />
            </h2>
            <p data-reveal className="mt-4 max-w-md text-lg text-muted">
              {c.stepsIntro}
            </p>
            <div data-reveal className="mt-7">
              <Link href="/request-quote" className={buttonClass("secondary", "group")}>
                <UploadIcon className="h-4 w-4" />
                {t("sendBoq")}
                <ArrowIcon className="nudge h-4 w-4" />
              </Link>
            </div>
            <div data-reveal="fade" data-scrub-draw className="mt-10 hidden max-w-xs lg:block">
              <Art kind="breaker" draw className="opacity-80" style={vars({ "--draw-dur": "2.4s" })} />
            </div>
          </div>
          <div data-reveal="fade" className="process relative">
            <span className="process-track" aria-hidden="true">
              <span className="process-fill" />
            </span>
            <ol className="space-y-5">
              {c.steps.map((s, i) => (
                <li key={s.title} data-reveal className="process-step relative ps-16">
                  <span
                    className="process-dot absolute start-0 top-5 grid h-11 w-11 place-items-center rounded-full border-2 border-brand-500 bg-primary text-sm font-bold text-primary-fg"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="rounded-card border border-border bg-elevated p-6 transition-colors duration-300 hover:border-brand-500 sm:p-7">
                    <span className="text-sm font-bold text-volt-600 dark:text-volt-400">{tp("step", { n: i + 1 })}</span>
                    <h3 className="mt-1 text-lg font-bold text-heading">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* Brands: continuous marquee (names only, with the trademark notice) */}
      <Section className="bg-surface">
        <Container className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 data-reveal="blur" className="text-3xl font-bold text-heading sm:text-4xl">
              {c.brandsHeading}
            </h2>
            <p data-reveal className="mt-3 max-w-3xl text-muted">
              {c.brandsBody}
            </p>
          </div>
          <Link href="/brands" className="group inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">
            {tp("viewAll")} <ArrowIcon className="nudge h-4 w-4" />
          </Link>
        </Container>
        <div data-reveal="fade" data-marquee data-scene="marquee" data-live className="mt-10">
          <div className="marquee">
            {[false, true].map((clone) => (
              <ul key={String(clone)} className="marquee-track" aria-hidden={clone || undefined}>
                {site.brands.map((b) => (
                  <li key={b} dir="ltr" className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-heading/75 sm:text-3xl">
                    {b}
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <Container className="mt-6 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-muted">{tc("trademarks")}</p>
            <button type="button" data-marquee-toggle data-pause={ts("pause")} data-play={ts("play")} className="marquee-toggle min-h-11 px-2 text-xs text-muted underline">
              {ts("pause")}
            </button>
          </Container>
        </div>
      </Section>

      {/* Sectors */}
      <Section>
        <Container>
          <h2 data-reveal="blur" className="text-3xl font-bold text-heading sm:text-4xl">
            {c.sectorsHeading}
          </h2>
          <ul data-stagger="scale" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {familyByKey("industries").entries.map((e) => (
              <li key={e.slug}>
                <Link href={`/industries/${e.slug}`} className="card-fx group flex h-full flex-col rounded-card border border-border bg-elevated p-5">
                  <h3 className="font-bold text-heading group-hover:text-primary">{e.content[locale].navLabel}</h3>
                  <p className="mt-1 flex-1 text-sm text-muted">{e.content[locale].summary}</p>
                  <ArrowIcon className="nudge mt-4 h-4 w-4 text-brand-500" />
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
            <h2 data-reveal="blur" className="text-3xl font-bold text-heading">
              {c.coverageHeading}
            </h2>
            <p data-reveal className="mt-3 text-muted">
              {c.coverageBody}
            </p>
            <ul data-stagger="scale" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {familyByKey("locations").entries.map((e) => (
                <li key={e.slug}>
                  <Link href={`/locations/${e.slug}`} className="chip flex min-h-11 items-center gap-2 rounded-lg border border-border bg-elevated px-3 py-2 text-sm font-semibold hover:border-brand-500 hover:text-primary">
                    <PinIcon className="h-4 w-4 shrink-0 text-brand-500" />
                    {e.content[locale].navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 data-reveal="blur" className="text-3xl font-bold text-heading">
              {c.toolsHeading}
            </h2>
            <ul data-stagger className="mt-6 space-y-3">
              {c.tools.map((tl) => (
                <li key={tl.href}>
                  <Link href={tl.href} className="card-fx group flex items-start justify-between gap-4 rounded-card border border-border bg-elevated p-5">
                    <span>
                      <span className="block text-lg font-bold text-heading group-hover:text-primary">{tl.title}</span>
                      <span className="mt-1 block text-sm text-muted">{tl.body}</span>
                    </span>
                    <ArrowIcon className="nudge mt-1 h-5 w-5 shrink-0 text-brand-500" />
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
                <h2 data-reveal="blur" className="text-3xl font-bold text-heading">
                  {tc("latestArticles")}
                </h2>
                <p data-reveal className="mt-2 text-muted">
                  {tc("latestIntro")}
                </p>
              </div>
              <Link href="/news" className="group inline-flex items-center gap-1 font-semibold text-primary hover:underline">
                {tc("allArticles")} <ArrowIcon className="nudge h-4 w-4" />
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
