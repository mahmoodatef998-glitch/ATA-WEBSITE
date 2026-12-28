/**
 * Route registry: the single list of public pages. Feeds sitemap.ts, generateMetadata,
 * check:seo (lengths + word counts) and the link checker. A page that is not here
 * is not in the sitemap.
 */
import type { L, Meta, TopicPage } from "@/content/types";
import { pageMeta } from "@/content/pages";
import { families, standalones } from "@/content/families";
import { NEWS_PATH, allArticles, articlePath, liveArticles } from "@/content/articles";
import { gensets, modelPath } from "@/lib/gensets";
import { modelMeta } from "@/content/gensets/copy";

export type RouteKind = "home" | "hub" | "child" | "model" | "tool" | "page" | "legal" | "news" | "article";

export type RouteEntry = {
  path: string; // locale-less, "/" for home
  kind: RouteKind;
  meta: L<Meta>;
  index: boolean;
  priority: number;
  /** Long-form content, for the word-count gate. */
  content?: L<TopicPage>;
  /** ISO date of the last content change (articles); the sitemap falls back to CONTENT_UPDATED_AT. */
  lastModified?: string;
};

const fixed = (path: string, kind: RouteKind, meta: L<Meta>, priority: number, index = true): RouteEntry => ({
  path,
  kind,
  meta,
  priority,
  index,
});

const metaOf = (c: L<TopicPage>): L<Meta> => ({ en: c.en.meta, ar: c.ar.meta });

/**
 * `includeScheduled` adds articles that are written but not live yet (future date or ⚠️ awaiting
 * review), so check:seo gates them before their day. The sitemap and metadata use live ones only.
 */
export function getRoutes(opts: { now?: Date; includeScheduled?: boolean } = {}): RouteEntry[] {
  const articles = opts.includeScheduled ? allArticles : liveArticles(opts.now);
  const newest = liveArticles(opts.now)[0];
  return [
    fixed("/", "home", pageMeta.home, 1),
    ...families.flatMap((f) => [
      { path: f.hub.path, kind: "hub" as const, meta: metaOf(f.hub.content), priority: f.priority.hub, index: true, content: f.hub.content },
      ...f.entries.map((e) => ({
        path: `${f.hub.path}/${e.slug}`,
        kind: "child" as const,
        meta: metaOf(e.content),
        priority: f.priority.child,
        index: true,
        content: e.content,
      })),
    ]),
    // Generator model pages (spec pages: meta is gated, the word count is not).
    ...gensets.map((g) => fixed(modelPath(g), "model", { en: modelMeta(g, "en"), ar: modelMeta(g, "ar") }, 0.6)),
    ...standalones.map((s) => ({ path: s.path, kind: "hub" as const, meta: metaOf(s.content), priority: 0.8, index: true, content: s.content })),
    fixed("/tools/cable-size-calculator", "tool", pageMeta.cableCalc, 0.8),
    fixed("/tools/panel-rfq-builder", "tool", pageMeta.panelBuilder, 0.7),
    fixed("/request-quote", "page", pageMeta.rfq, 0.8),
    fixed("/contact", "page", pageMeta.contact, 0.7),
    fixed("/about", "page", pageMeta.about, 0.6),
    { ...fixed(NEWS_PATH, "news", pageMeta.news, 0.6), lastModified: newest && (newest.updated ?? newest.published) },
    ...articles.map((a) => ({
      path: articlePath(a.slug),
      kind: "article" as const,
      meta: metaOf(a.content),
      priority: 0.6,
      index: true,
      content: a.content,
      lastModified: a.updated ?? a.published,
    })),
    fixed("/privacy", "legal", pageMeta.privacy, 0.2, false),
    fixed("/terms", "legal", pageMeta.terms, 0.2, false),
  ];
}

export const routeFor = (path: string) => getRoutes().find((r) => r.path === path);

export { pageText } from "./page-text";
