import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { Article, TopicPage } from "@/content/types";
import { NEWS_PATH, articleBySlug, articlePath } from "@/content/articles";
import { TopicView } from "@/components/blocks/TopicView";
import { RichText } from "@/components/blocks/RichText";
import { Linker, autoLinkMarkdown, explicitHrefs } from "@/lib/autolink";
import {
  dbArticle,
  dbDescription,
  formatDate,
  localizeLinks,
  readingMinutes,
  type DbArticle,
} from "@/lib/articles";
import { renderMarkdown } from "@/lib/markdown";
import { labelFor, summaryFor } from "@/lib/nav";
import { assertLocale, metaFor } from "@/lib/meta";
import { pageText } from "@/lib/page-text";
import { articleLd, buildMetadata, isoDate, ogImage, urlFor } from "@/lib/seo";
import { wordCount } from "@/lib/utils";

type P = { params: Promise<{ locale: string; slug: string }> };

// Rendered per request: a scheduled git article goes live on its date (UAE) without a deploy,
// and database articles appear when staff publish them.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale: l, slug } = await params;
  if (articleBySlug(slug)) return metaFor(l, articlePath(slug));
  const locale = assertLocale(l);
  const a = await dbArticle(slug);
  if (!a) notFound();
  return buildMetadata({
    locale,
    path: articlePath(slug),
    title: a[`title_${locale}`],
    description: dbDescription(a, locale),
    article: {
      published: a.published_at ?? a.updated_at,
      modified: a.updated_at,
    },
  });
}

/** Database articles link to the main sections and tools (git articles list their own). */
const DB_RELATED = [
  "/switchgear",
  "/cables",
  "/tools/cable-size-calculator",
  "/tools/panel-rfq-builder",
  "/request-quote",
];

export default async function ArticlePage({ params }: P) {
  const { locale: l, slug } = await params;
  const locale = assertLocale(l);
  setRequestLocale(locale);
  const git = articleBySlug(slug);
  if (git) return renderGit(locale, git);
  const db = await dbArticle(slug);
  if (!db) notFound();
  return renderDb(locale, db);
}

async function heroNote(
  locale: Locale,
  published: string,
  updated: string | undefined,
  words: number,
) {
  const t = await getTranslations({ locale, namespace: "common" });
  return (
    <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
      <time dateTime={isoDate(published)}>
        {t("published", { date: formatDate(published, locale) })}
      </time>
      {updated && updated.slice(0, 10) !== published.slice(0, 10) && (
        <time dateTime={isoDate(updated)}>
          {t("updated", { date: formatDate(updated, locale) })}
        </time>
      )}
      <span>{t("minRead", { n: readingMinutes(words) })}</span>
    </p>
  );
}

async function crumbs(locale: Locale, label: string, path: string) {
  const tn = await getTranslations({ locale, namespace: "nav" });
  return [
    { name: tn("home"), path: "/" },
    { name: tn("news"), path: NEWS_PATH },
    { name: label, path },
  ];
}

const link = (href: string, l: Locale) => ({
  href,
  label: labelFor(href, l),
  summary: summaryFor(href, l),
});

async function renderGit(locale: Locale, a: Article) {
  const t = await getTranslations({ locale, namespace: "common" });
  const page = a.content[locale];
  const path = articlePath(a.slug);
  const texts = page.sections.flatMap((s) => [
    ...(s.paragraphs ?? []),
    ...(s.bullets ?? []),
  ]);
  // Each target is linked once: explicit links first, then up to MAX_AUTO first mentions of key terms.
  const linker = new Linker(locale, [path, ...explicitHrefs(texts)]);
  const url = urlFor(locale, path);
  return (
    <TopicView
      locale={locale}
      path={path}
      page={page}
      art={a.art}
      eyebrow={t("article")}
      crumbs={await crumbs(locale, page.navLabel, path)}
      heroNote={await heroNote(
        locale,
        a.published,
        a.updated,
        wordCount(pageText(page)),
      )}
      text={(s) => <RichText segs={linker.segs(s)} />}
      related={a.related.map((h) => link(h, locale))}
      extraLd={[
        articleLd({
          url,
          headline: page.h1,
          description: page.meta.description,
          locale,
          published: isoDate(a.published),
          modified: isoDate(a.updated ?? a.published),
          image: ogImage(path),
        }),
      ]}
    />
  );
}

async function renderDb(locale: Locale, a: DbArticle) {
  const t = await getTranslations({ locale, namespace: "common" });
  const path = articlePath(a.slug);
  const title = a[`title_${locale}`];
  const description = dbDescription(a, locale);
  const body = a[`body_${locale}`] ?? "";
  const html = localizeLinks(
    renderMarkdown(autoLinkMarkdown(body, locale, [path])),
    locale,
  );
  const page: TopicPage = {
    meta: { title, description },
    navLabel: title,
    h1: title,
    intro: description,
    summary: description,
    sections: [],
    faqs: a[`faq_${locale}`] ?? [],
  };
  const published = a.published_at ?? a.updated_at;
  return (
    <TopicView
      locale={locale}
      path={path}
      page={page}
      art="panel"
      eyebrow={t("article")}
      crumbs={await crumbs(locale, title, path)}
      heroNote={await heroNote(
        locale,
        published,
        a.updated_at,
        wordCount(body),
      )}
      slot={<div dangerouslySetInnerHTML={{ __html: html }} />}
      related={DB_RELATED.map((h) => link(h, locale))}
      extraLd={[
        articleLd({
          url: urlFor(locale, path),
          headline: title,
          description,
          locale,
          published,
          modified: a.updated_at,
          image: ogImage(path),
        }),
      ]}
    />
  );
}
