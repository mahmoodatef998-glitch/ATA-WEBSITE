import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { Standalone } from "@/content/types";
import { familyByKey, type Family } from "@/content/families";
import { TopicView } from "@/components/blocks/TopicView";
import { itemListLd, pageListLd, urlFor } from "@/lib/seo";
import { labelFor, summaryFor } from "@/lib/nav";
import { articleFor, articlePath, liveArticles } from "@/content/articles";
import { assertLocale, metaFor } from "@/lib/meta";

const link = (href: string, l: Locale, withSummary = false) => ({ href, label: labelFor(href, l), summary: withSummary ? summaryFor(href, l) : undefined });

/** Up to two articles written about a hub or its children. */
const hubArticles = (f: Family) =>
  liveArticles()
    .filter((a) => a.related.some((p) => p === f.hub.path || p.startsWith(`${f.hub.path}/`)))
    .slice(0, 2)
    .map((a) => articlePath(a.slug));

/** Hub page: links to every child (internal linking rule). `slot` renders after the sections (e.g. a finder or form). */
export async function renderHub(locale: Locale, f: Family, slot?: ReactNode, visual?: ReactNode) {
  const tn = await getTranslations({ locale, namespace: "nav" });
  const page = f.hub.content[locale];
  const base = f.hub.path;
  const childPages = f.entries.map((e) => ({ href: `${base}/${e.slug}`, label: e.content[locale].navLabel, summary: e.content[locale].summary, art: e.art }));
  const listLd = f.product
    ? itemListLd(f.entries.map((e) => ({ name: e.content[locale].navLabel, description: e.content[locale].meta.description, url: urlFor(locale, `${base}/${e.slug}`), brands: e.brands, category: f.category })))
    : pageListLd(f.entries.map((e) => ({ name: e.content[locale].navLabel, url: urlFor(locale, `${base}/${e.slug}`) })));
  return (
    <TopicView
      locale={locale}
      path={base}
      page={page}
      art={f.hub.art}
      eyebrow={page.navLabel}
      crumbs={[{ name: tn("home"), path: "/" }, { name: page.navLabel, path: base }]}
      brands={[...new Set(f.entries.flatMap((e) => e.brands))]}
      childPages={childPages}
      related={[...f.hubRelated.map((h) => link(h, locale)), ...hubArticles(f).map((h) => link(h, locale, true))]}
      extraLd={[listLd]}
      slot={slot}
      visual={visual}
    />
  );
}

/** Child page: links back to the hub, 3 siblings, 1 tool, plus any extra related pages. */
export async function renderChild(locale: Locale, f: Family, slug: string, slot?: ReactNode, visual?: ReactNode) {
  const entry = f.entries.find((e) => e.slug === slug);
  if (!entry) notFound();
  const tn = await getTranslations({ locale, namespace: "nav" });
  const page = entry.content[locale];
  const hub = f.hub.content[locale];
  const base = f.hub.path;
  const siblings = entry.siblings.map((s) => link(`${base}/${s}`, locale, true));
  const article = articleFor(`${base}/${slug}`, base);
  return (
    <TopicView
      locale={locale}
      path={`${base}/${slug}`}
      page={page}
      art={entry.art}
      eyebrow={hub.navLabel}
      crumbs={[
        { name: tn("home"), path: "/" },
        { name: hub.navLabel, path: base },
        { name: page.navLabel, path: `${base}/${slug}` },
      ]}
      brands={entry.brands}
      related={[
        ...siblings,
        ...(entry.related ?? []).map((r) => link(r, locale, true)),
        { href: base, label: hub.navLabel, summary: hub.summary },
        link(f.tool, locale),
        ...(article ? [link(articlePath(article.slug), locale, true)] : []),
      ]}
      extraLd={f.childLd?.(entry, locale)}
      slot={slot}
      visual={visual}
    />
  );
}

/** One-off long-form page (components, generators), with an optional slot (e.g. an enquiry form). */
export async function renderStandalone(locale: Locale, s: Standalone, slot?: ReactNode) {
  const tn = await getTranslations({ locale, namespace: "nav" });
  const page = s.content[locale];
  return (
    <TopicView
      locale={locale}
      path={s.path}
      page={page}
      art={s.art}
      eyebrow={page.navLabel}
      crumbs={[{ name: tn("home"), path: "/" }, { name: page.navLabel, path: s.path }]}
      brands={s.brands}
      related={s.related.map((r) => link(r, locale, true))}
      slot={slot}
    />
  );
}

type HubParams = { params: Promise<{ locale: string }> };
type ChildParams = { params: Promise<{ locale: string; slug: string }> };

/** Route exports for a family hub page. */
export function hubRoute(key: Family["key"]) {
  const f = familyByKey(key);
  return {
    generateMetadata: async ({ params }: HubParams): Promise<Metadata> => metaFor((await params).locale, f.hub.path),
    Page: async function HubPage({ params }: HubParams) {
      const locale = assertLocale((await params).locale);
      setRequestLocale(locale);
      return renderHub(locale, f);
    },
  };
}

/** Route exports for a family child page ([slug]). */
export function childRoute(key: Family["key"]) {
  const f = familyByKey(key);
  return {
    generateStaticParams: () => f.entries.map((e) => ({ slug: e.slug })),
    generateMetadata: async ({ params }: ChildParams): Promise<Metadata> => {
      const { locale, slug } = await params;
      return metaFor(locale, `${f.hub.path}/${slug}`);
    },
    Page: async function ChildPage({ params }: ChildParams) {
      const { locale: l, slug } = await params;
      const locale = assertLocale(l);
      setRequestLocale(locale);
      return renderChild(locale, f, slug);
    },
  };
}
