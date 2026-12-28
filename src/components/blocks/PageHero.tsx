import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { Container, Eyebrow, Words, vars } from "@/components/ui/primitives";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Header band for fixed pages: breadcrumbs, H1 and the answer-first intro (runs under the
 *  transparent header; words of the H1 and the intro arrive in turn, motion.css; the GSAP
 *  "hero" scene adds scroll depth). */
export function PageHero({ locale, crumbs, eyebrow, h1, intro, children }: { locale: Locale; crumbs: Crumb[]; eyebrow?: string; h1: string; intro: string; children?: ReactNode }) {
  return (
    <div data-scene="hero" className="relative -mt-16 overflow-hidden border-b border-border bg-surface pt-16">
      <div data-part="grid" className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative py-10 lg:py-12">
        <div data-part="copy" className="max-w-3xl">
          <div className="hero-in">
            <Breadcrumbs locale={locale} items={crumbs} />
          </div>
          {eyebrow && (
            <div className="hero-in mt-6" style={vars({ "--d": "60ms" })}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          )}
          <h1 className={`${eyebrow ? "" : "mt-6 "}split split-in text-3xl font-extrabold tracking-tight text-heading sm:text-4xl`} style={vars({ "--d": "120ms" })}>
            <Words text={h1} />
          </h1>
          <p className="hero-in mt-4 text-lg leading-relaxed text-muted" style={vars({ "--d": "360ms" })}>
            {intro}
          </p>
          {children && (
            <div className="hero-in" style={vars({ "--d": "460ms" })}>
              {children}
            </div>
          )}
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
