import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Art as ArtKind, TopicPage } from "@/content/types";
import { Container, Eyebrow, buttonClass } from "@/components/ui/primitives";
import { UploadIcon, WhatsAppIcon, CheckIcon } from "@/components/ui/icons";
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
  /** Renders section paragraphs and bullets (articles: inline and auto links). Called in document order. */
  text?: (s: string) => ReactNode;
}) {
  const { locale, page } = props;
  const txt = props.text ?? ((s: string) => s);
  const t = await getTranslations({ locale, namespace: "common" });
  const tc = await getTranslations({ locale, namespace: "cta" });

  return (
    <>
      <div className="border-b border-border bg-surface">
        <Container className="grid items-center gap-8 py-10 lg:grid-cols-[1.3fr_1fr] lg:py-14">
          <div>
            <Breadcrumbs locale={locale} items={props.crumbs} />
            <div className="mt-6">
              <Eyebrow>{props.eyebrow}</Eyebrow>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">{page.h1}</h1>
            {props.heroNote}
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{page.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/request-quote" className={buttonClass("primary")}>
                <UploadIcon className="h-4 w-4" />
                {tc("sendBoq")}
              </Link>
              <a href={waLink()} data-track="whatsapp" data-label="hero" rel="nofollow noopener" target="_blank" className={buttonClass("whatsapp")}>
                <WhatsAppIcon className="h-4 w-4" />
                {tc("whatsapp")}
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm rounded-2xl border border-border bg-elevated p-6 shadow-sm">
            <Art kind={props.art} />
          </div>
        </Container>
      </div>

      <Container className="mt-8">
        <TrustStrip locale={locale} />
      </Container>

      {props.childPages && (
        <Container className="mt-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {props.childPages.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="group flex h-full flex-col rounded-card border border-border bg-elevated p-5 transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md">
                  <Art kind={c.art} className="mb-4 h-24 w-auto self-start" />
                  <span className="text-lg font-bold text-heading group-hover:text-primary">{c.label}</span>
                  <span className="mt-1 text-sm text-muted">{c.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}

      <Container className="mt-4 grid gap-10 lg:grid-cols-[1fr_16rem]">
        <article className="prose-ata min-w-0">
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
          <nav aria-label={t("onThisPage")} className="sticky top-24 mt-10 rounded-card border border-border p-4 text-sm">
            <p className="mb-2 font-bold text-heading">{t("onThisPage")}</p>
            <ul className="space-y-1.5">
              {page.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${slugify(s.heading, i)}`} className="text-muted hover:text-primary">{s.heading}</a>
                </li>
              ))}
              <li><a href="#faq" className="text-muted hover:text-primary">{t("faq")}</a></li>
            </ul>
          </nav>
        </aside>
      </Container>

      <CtaBand locale={locale} />
      <JsonLd data={[webPageLd({ url: urlFor(locale, props.path), name: page.h1, description: page.meta.description, locale }), ...(props.extraLd ?? [])]} />
    </>
  );
}
