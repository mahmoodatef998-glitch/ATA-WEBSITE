import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Header band for fixed pages: breadcrumbs, H1 and the answer-first intro. */
export function PageHero({ locale, crumbs, eyebrow, h1, intro, children }: { locale: Locale; crumbs: Crumb[]; eyebrow?: string; h1: string; intro: string; children?: ReactNode }) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-10 lg:py-12">
        <div className="animate-rise max-w-3xl">
          <Breadcrumbs locale={locale} items={crumbs} />
          {eyebrow && <div className="mt-6"><Eyebrow>{eyebrow}</Eyebrow></div>}
          <h1 className={`${eyebrow ? "" : "mt-6 "}text-3xl font-extrabold tracking-tight text-heading sm:text-4xl`}>{h1}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>
          {children}
        </div>
      </Container>
    </div>
  );
}

/** Long-form sections for fixed pages (same styling as topic pages). */
export function Prose({ sections }: { sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[] }) {
  return (
    <div className="prose-ata">
      {sections.map((s, i) => (
        <section key={s.heading} aria-labelledby={`p${i}`}>
          <h2 id={`p${i}`}>{s.heading}</h2>
          {s.paragraphs?.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
          {s.bullets && <ul>{s.bullets.map((b) => <li key={b.slice(0, 32)}>{b}</li>)}</ul>}
        </section>
      ))}
    </div>
  );
}
