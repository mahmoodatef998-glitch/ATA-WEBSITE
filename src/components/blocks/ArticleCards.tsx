import type { CSSProperties } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Art } from "@/components/art/Art";
import { ArrowIcon } from "@/components/ui/icons";
import { formatDate, type ArticleCard } from "@/lib/articles";

export function ArticleCards({
  locale,
  cards,
  cta,
  headingLevel = 2,
}: {
  locale: Locale;
  cards: ArticleCard[];
  cta: string;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul data-stagger data-scene="depth" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, i) => (
        <li key={c.href}>
          <Link href={c.href} data-tilt className="card-fx group flex h-full flex-col overflow-hidden rounded-card border border-border bg-elevated p-5">
            <span data-depth="10" className="mb-4 self-start">
              <Art
                kind={c.art}
                draw
                className="card-art block h-20 w-auto"
                style={{ "--draw-delay": `${0.2 + Math.min(i, 8) * 0.07}s`, "--draw-dur": "1.6s" } as CSSProperties}
              />
            </span>
            <time
              dateTime={c.date}
              className="text-xs font-semibold uppercase tracking-wide text-muted"
            >
              {formatDate(c.date, locale)}
            </time>
            <H className="mt-1 text-lg font-bold text-heading group-hover:text-primary">
              {c.title}
            </H>
            <p className="mt-1 flex-1 text-sm text-muted">{c.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              {cta} <ArrowIcon className="nudge h-4 w-4" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
