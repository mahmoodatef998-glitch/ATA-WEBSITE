import type { ReactNode } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Art as ArtKind, TopicPage } from "@/content/types";
import { Container, Eyebrow, Words, buttonClass, vars } from "@/components/ui/primitives";
import { ArrowIcon, UploadIcon, WhatsAppIcon, CheckIcon } from "@/components/ui/icons";
import { Art } from "@/components/art/Art";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { TrustStrip } from "./TrustStrip";
import { ContentTable } from "./ContentTable";
import { FaqBlock } from "./FaqBlock";
import { RelatedLinks } from "./RelatedLinks";
import { CtaBand } from "./CtaBand";
import { JsonLd } from "./JsonLd";
import { urlFor, webPageLd } from "@/lib/seo";
import { waLink } from "@/lib/site";
import { photoFor, photoNote } from "@/lib/photos";

const slugify = (s: string, i: number) => `s${i + 1}`;

/** Renders a hub or child page: answer-first intro, trust strip, sections, RFQ list, brands, FAQ, related, CTA. */
export async function TopicView(props: {
  locale: Locale;
  path: string;
  page: TopicPage;
  art: ArtKind;
  crumbs: Crumb[];
  eyebrow: string;
  brands?: string[];
  /** Hub only: child cards shown after the intro. */
  childPages?: { href: string; label: string; summary: string; art: ArtKind }[];
  related: { href: string; label: string; summary?: string }[];
  extraLd?: object[];
  /** Rendered after the sections/RFQ list, before brands and FAQ (e.g. an enquiry form). */
  slot?: ReactNode;
  /** Shown under the H1 (e.g. an article's dates). */
  heroNote?: ReactNode;
  /** Replaces the hero photo or drawing (generator hub and engine families: the range in 3D, RangeVisual). */
  visual?: ReactNode;
  /** Renders section paragraphs and bullets (articles: inline and auto links). Called in document order. */
  text?: (s: string) => ReactNode;
}) {
  const { locale, page } = props;
  const txt = props.text ?? ((s: string) => s);
  const t = await getTranslations({ locale, namespace: "common" });
  const tc = await getTranslations({ locale, namespace: "cta" });
  const photo = photoFor(props.path);

  return (
    <>
      {/* Hero (motion.css): runs under the transparent header; H1 words and intro arrive in turn,
          the drawing pops in, wipes up and draws itself. GSAP "hero" scene adds scroll depth. */}
      <div data-scene="hero" className="relative -mt-16 overflow-hidden border-b border-border bg-surface pt-16">
        <div data-part="grid" className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container
          className={`relative grid items-center gap-8 py-10 lg:py-14 ${props.visual ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" : "lg:grid-cols-[1.3fr_1fr]"}`}
        >
          <div data-part="copy">
            <div className="hero-in">
              <Breadcrumbs locale={locale} items={props.crumbs} />
            </div>
            <div className="hero-in mt-6" style={vars({ "--d": "60ms" })}>
              <Eyebrow>{props.eyebrow}</Eyebrow>
            </div>
            <h1 className="split split-in text-3xl font-extrabold tracking-tight text-heading sm:text-4xl" style={vars({ "--d": "120ms" })}>
              <Words text={page.h1} />
            </h1>
            {props.heroNote}
            <p className="hero-in mt-4 max-w-2xl text-lg leading-relaxed text-muted" style={vars({ "--d": "380ms" })}>
              {page.intro}
            </p>
            <div className="hero-in mt-6 flex flex-wrap gap-3" style={vars({ "--d": "500ms" })}>
              <Link href="/request-quote" data-magnetic className={buttonClass("primary")}>
                <UploadIcon className="h-4 w-4" />
                {tc("sendBoq")}
              </Link>
              <a href={waLink()} data-track="whatsapp" data-label="hero" rel="nofollow noopener" target="_blank" data-magnetic className={buttonClass("whatsapp")}>
                <WhatsAppIcon className="h-4 w-4" />
                {tc("whatsapp")}
              </a>
            </div>
          </div>
          <div data-part="visual">
            {/* Phones: capped at 16rem so the intro, not the photo, is the page's largest paint (LCP budget). */}
            {props.visual ? (
              props.visual
            ) : photo ? (
              <figure className="hero-pop relative m-0 mx-auto w-full max-w-[16rem] overflow-hidden rounded-2xl border border-border bg-elevated shadow-[0_24px_60px_-36px_rgb(11_37_69/0.45)] sm:max-w-md lg:max-w-xl" style={vars({ "--d": "160ms" })}>
                <Image src={photo.src} width={photo.w} height={photo.h} alt={photo.alt[locale]} priority fetchPriority="high" sizes="(min-width: 1024px) 36rem, (min-width: 640px) 28rem, 16rem" className="block h-auto w-full" />
                <figcaption className="absolute bottom-2 end-2 rounded-md bg-brand-900/60 px-2 py-0.5 text-[0.6875rem] text-white">{photoNote[locale]}</figcaption>
              </figure>
            ) : (
              <div className="hero-pop mx-auto w-full max-w-sm rounded-2xl border border-border bg-elevated p-6 shadow-[0_24px_60px_-36px_rgb(11_37_69/0.45)]" style={vars({ "--d": "160ms" })}>
                <div className="hero-mask" style={vars({ "--d": "280ms" })}>
                  <Art kind={props.art} draw style={vars({ "--draw-delay": "0.4s", "--draw-dur": "1.8s" })} />
                </div>
              </div>
            )}
          </div>
        </Container>
      </div>

      <Container className="mt-8">
        <TrustStrip locale={locale} />
      </Container>

      {props.childPages && (
        <Container className="mt-12">
          <ul data-stagger data-scene="depth" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {props.childPages.map((c, i) => (
              <li key={c.href}>
                <Link href={c.href} data-tilt className="card-fx group flex h-full flex-col overflow-hidden rounded-card border border-border bg-elevated p-5">
                  <span data-depth="10" className="mb-4 self-start">
                    <Art kind={c.art} draw className="card-art block h-24 w-auto" style={vars({ "--draw-delay": `${0.2 + Math.min(i, 8) * 0.07}s`, "--draw-dur": "1.6s" })} />
                  </span>
                  <span className="text-lg font-bold text-heading group-hover:text-primary">{c.label}</span>
                  <span className="mt-1 flex-1 text-sm text-muted">{c.summary}</span>
                  <ArrowIcon className="nudge mt-4 h-4 w-4 text-brand-500" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}

      {/* GSAP "read" scene: the bar under the header fills as the article is read and the
          "On this page" list follows the section in view. */}
      <Container data-scene="read" className="mt-4 grid gap-10 lg:grid-cols-[1fr_16rem]">
        <article data-part="body" className="prose-ata min-w-0">
          {page.sections.map((s, i) => (
            <section key={s.heading} aria-labelledby={slugify(s.heading, i)}>
              <h2 id={slugify(s.heading, i)}>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p.slice(0, 32)}>{txt(p)}</p>)}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b.slice(0, 32)}>{txt(b)}</li>
                  ))}
                </ul>
              )}
              {s.table && <ContentTable table={s.table} />}
              {s.outro?.map((p) => <p key={p.slice(0, 32)}>{txt(p)}</p>)}
            </section>
          ))}

          {page.rfq && (
            <section aria-labelledby="rfq" className="mt-10 rounded-card border border-border border-s-4 border-s-volt-400 bg-surface p-6">
              <h2 id="rfq" className="!mt-0">{page.rfq.heading}</h2>
              <ul className="!list-none !ps-0">
                {page.rfq.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <Link href="/request-quote" className={buttonClass("primary", "mt-4 no-underline")}>
                <UploadIcon className="h-4 w-4" />
                {tc("sendBoq")}
              </Link>
            </section>
          )}

          {props.slot}

          {props.brands && props.brands.length > 0 && (
            <section aria-labelledby="brands" className="mt-10">
              <h2 id="brands">{t("brandsWeSupply")}</h2>
              <ul className="!mt-3 flex !list-none flex-wrap gap-2 !ps-0">
                {props.brands.map((b) => (
                  <li key={b} dir="ltr" className="rounded-full border border-border bg-elevated px-3 py-1 text-sm font-semibold">{b}</li>
                ))}
              </ul>
              <p className="text-xs text-muted">{t("trademarks")}</p>
            </section>
          )}

          <FaqBlock heading={t("faq")} faqs={page.faqs} />
          <RelatedLinks heading={t("related")} links={props.related} />
        </article>

        <aside className="hidden lg:block">
          <nav data-part="toc" aria-label={t("onThisPage")} className="toc sticky top-24 mt-10 rounded-card border border-border p-4 text-sm">
            <p className="mb-2 font-bold text-heading">{t("onThisPage")}</p>
            <div className="relative">
              <span className="toc-marker" aria-hidden="true" />
              <ul className="space-y-1.5">
                {page.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading, i)}`} className="text-muted hover:text-primary">{s.heading}</a>
                  </li>
                ))}
                <li><a href="#faq" className="text-muted hover:text-primary">{t("faq")}</a></li>
              </ul>
            </div>
          </nav>
        </aside>
      </Container>

      <CtaBand locale={locale} />
      <JsonLd data={[webPageLd({ url: urlFor(locale, props.path), name: page.h1, description: page.meta.description, locale }), ...(props.extraLd ?? [])]} />
    </>
  );
}
