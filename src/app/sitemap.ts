import type { MetadataRoute } from "next";
import { getRoutes } from "@/lib/routes";
import { urlFor } from "@/lib/seo";
import { locales } from "@/i18n/routing";

/** Built from the route registry: indexable pages only, both locales, hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(process.env.CONTENT_UPDATED_AT ?? "2026-12-07");
  return getRoutes()
    .filter((r) => r.index)
    .flatMap((r) =>
      locales.map((l) => ({
        url: urlFor(l, r.path),
        lastModified,
        changeFrequency: r.kind === "home" ? ("weekly" as const) : ("monthly" as const),
        priority: r.priority,
        alternates: { languages: { ...Object.fromEntries(locales.map((x) => [x, urlFor(x, r.path)])), "x-default": urlFor("en", r.path) } },
      })),
    );
}
