import type { Faq } from "@/content/types";
import { faqLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { ChevronIcon } from "@/components/ui/icons";

/** Accordion: answers ease open (height + fade, motion.css .faq-item); the list reveals on scroll. */
export function FaqBlock({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq" className="mt-12">
      <h2 id="faq" data-reveal="blur" className="text-2xl font-bold text-heading">{heading}</h2>
      <div data-reveal className="mt-4 divide-y divide-border rounded-card border border-border bg-elevated">
        {faqs.map((f) => (
          <details key={f.q} className="faq-item group p-0">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
              <h3 className="text-base">{f.q}</h3>
              <ChevronIcon className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqLd(faqs)} />
    </section>
  );
}
