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
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <li key={c.href}>
          <Link
            href={c.href}
            className="group flex h-full flex-col rounded-card border border-border bg-elevated p-5 transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md"
          >
            <Art kind={c.art} className="mb-4 h-20 w-auto self-start" />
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
              {cta} <ArrowIcon className="h-4 w-4" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
