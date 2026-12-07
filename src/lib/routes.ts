/**
 * Route registry: the single list of public pages. Feeds sitemap.ts, generateMetadata,
 * check:seo (lengths + word counts) and the link checker. A page that is not here
 * is not in the sitemap.
 */
import type { L, Meta, TopicPage } from "@/content/types";
import { pageMeta } from "@/content/pages";
import { switchgearHub, switchgearTypes } from "@/content/switchgear";
import { cablesHub, cableTypes } from "@/content/cables";

export type RouteKind = "home" | "hub" | "child" | "tool" | "page" | "legal";

export type RouteEntry = {
  path: string; // locale-less, "/" for home
  kind: RouteKind;
  meta: L<Meta>;
  index: boolean;
  priority: number;
  /** Long-form content, for the word-count gate. */
  content?: L<TopicPage>;
};

const fixed = (path: string, kind: RouteKind, meta: L<Meta>, priority: number, index = true): RouteEntry => ({
  path,
  kind,
  meta,
  priority,
  index,
});

export function getRoutes(): RouteEntry[] {
  return [
    fixed("/", "home", pageMeta.home, 1),
    { path: switchgearHub.path, kind: "hub", meta: { en: switchgearHub.content.en.meta, ar: switchgearHub.content.ar.meta }, priority: 0.9, index: true, content: switchgearHub.content },
    ...switchgearTypes.map((t) => ({
      path: `/switchgear/${t.slug}`,
      kind: "child" as const,
      meta: { en: t.content.en.meta, ar: t.content.ar.meta },
      priority: 0.8,
      index: true,
      content: t.content,
    })),
    { path: cablesHub.path, kind: "hub", meta: { en: cablesHub.content.en.meta, ar: cablesHub.content.ar.meta }, priority: 0.9, index: true, content: cablesHub.content },
    ...cableTypes.map((t) => ({
      path: `/cables/${t.slug}`,
      kind: "child" as const,
      meta: { en: t.content.en.meta, ar: t.content.ar.meta },
      priority: 0.8,
      index: true,
      content: t.content,
    })),
    fixed("/tools/cable-size-calculator", "tool", pageMeta.cableCalc, 0.8),
    fixed("/tools/panel-rfq-builder", "tool", pageMeta.panelBuilder, 0.7),
    fixed("/request-quote", "page", pageMeta.rfq, 0.8),
    fixed("/contact", "page", pageMeta.contact, 0.7),
    fixed("/about", "page", pageMeta.about, 0.6),
    fixed("/privacy", "legal", pageMeta.privacy, 0.2, false),
    fixed("/terms", "legal", pageMeta.terms, 0.2, false),
  ];
}

export const routeFor = (path: string) => getRoutes().find((r) => r.path === path);

/** Plain text of a long-form page, for word counts and llms.txt. */
export function pageText(p: TopicPage): string {
  const parts: string[] = [p.h1, p.intro];
  for (const s of p.sections) {
    parts.push(s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? []));
    if (s.table) parts.push(s.table.caption, ...s.table.head, ...s.table.rows.flat(), s.table.note ?? "");
  }
  if (p.rfq) parts.push(p.rfq.heading, ...p.rfq.items);
  for (const f of p.faqs) parts.push(f.q, f.a);
  return parts.join(" ");
}
