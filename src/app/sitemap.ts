import type { MetadataRoute } from "next";
import { getRoutes } from "@/lib/routes";
import { urlFor } from "@/lib/seo";
import { locales } from "@/i18n/routing";
import { articlePath } from "@/content/articles";
import { dbArticles } from "@/lib/articles";

const alternates = (path: string) => ({
  languages: { ...Object.fromEntries(locales.map((x) => [x, urlFor(x, path)])), "x-default": urlFor("en", path) },
});

// Rendered per request; the article query itself is cached and revalidated by tag when staff publish.
export const dynamic = "force-dynamic";

/** Built from the route registry (indexable pages, both locales, hreflang) plus articles published in the admin. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date(process.env.CONTENT_UPDATED_AT ?? "2026-12-07");
  const fixed = getRoutes()
    .filter((r) => r.index)
    .flatMap((r) =>
      locales.map((l) => ({
        url: urlFor(l, r.path),
        lastModified: r.lastModified ? new Date(r.lastModified) : lastModified,
        changeFrequency: r.kind === "home" || r.kind === "news" ? ("weekly" as const) : ("monthly" as const),
        priority: r.priority,
        alternates: alternates(r.path),
      })),
    );
  const fromDb = (await dbArticles()).flatMap((a) =>
    locales.map((l) => ({
      url: urlFor(l, articlePath(a.slug)),
      lastModified: new Date(a.updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: alternates(articlePath(a.slug)),
    })),
  );
  return [...fixed, ...fromDb];
}
