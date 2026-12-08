import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/routing";
import { routeFor } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { articleBySlug } from "@/content/articles";

/** generateMetadata for any registered route. */
export function metaFor(locale: string, path: string): Metadata {
  const r = routeFor(path);
  if (!r || !isLocale(locale)) notFound();
  const m = r.meta[locale as Locale];
  const article = r.kind === "article" ? articleBySlug(path.split("/").pop()!) : undefined;
  return buildMetadata({
    locale: locale as Locale,
    path,
    title: m.title,
    description: m.description,
    index: r.index,
    article: article && { published: article.published, modified: article.updated ?? article.published },
  });
}

export function assertLocale(locale: string): Locale {
  if (!isLocale(locale)) notFound();
  return locale;
}
