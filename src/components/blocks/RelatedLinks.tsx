import { Link } from "@/i18n/navigation";
import { ArrowIcon } from "@/components/ui/icons";

export function RelatedLinks({ heading, links }: { heading: string; links: { href: string; label: string; summary?: string }[] }) {
  return (
    <section aria-labelledby="related" className="mt-12">
      <h2 id="related" className="text-2xl font-bold text-heading">{heading}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex h-full items-start justify-between gap-3 rounded-card border border-border bg-elevated p-4 transition hover:border-brand-500">
              <span>
                <span className="block font-semibold text-heading group-hover:text-primary">{l.label}</span>
                {l.summary && <span className="mt-1 block text-sm text-muted">{l.summary}</span>}
              </span>
              <ArrowIcon className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
