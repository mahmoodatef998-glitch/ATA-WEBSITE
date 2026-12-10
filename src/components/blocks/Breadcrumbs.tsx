import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { breadcrumbLd, urlFor } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ locale, items }: { locale: Locale; items: Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true" className="opacity-50">/</span>}
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-fg">{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:text-primary hover:underline">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(items.map((c) => ({ name: c.name, url: urlFor(locale, c.path) })))} />
    </>
  );
}
