import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container, Eyebrow, Words, buttonClass } from "@/components/ui/primitives";
import { ArrowIcon, UploadIcon } from "@/components/ui/icons";
import { HERO_DEFAULT, heroModels } from "@/lib/hero-models";
import { PART_KEYS, heroText, modelHref, optionLabel, sheetHref, specRows, stageCopy } from "@/content/genset3d-copy";
import { GensetBoot } from "./GensetBoot";

/*
 * Home "Generator solutions" (under the cinematic hero): an ATA set built in 3D as the visitor scrolls, then any
 * model of the range, from any engine brand, at its real size and weight.
 * Server-rendered and complete without script: copy, calls to action, a poster of the set (the fallback for small
 * screens, reduced motion and no WebGL), the part captions and the model card.
 * - GensetBoot loads src/components/home/genset-picker.ts on idle: it enables the model picker, which swaps the
 *   card, the captions and (when it runs) the 3D model. On small screens a button plays the assembly in 3D.
 * - On screens ≥ 1024 × 640 the CSS pins the stage (src/app/motion.css, .g3d) and the GSAP scene "genset"
 *   (src/components/motion/scenes.ts) scrubs the captions and loads Three.js (src/components/three/genset-hero.ts)
 *   to build the set over the poster. Nothing in the first-load JS knows about Three.js.
 * The rows behind the picker come from the static /api/hero-models, fetched when the picker is first touched
 * (or when the 3D scene starts), so they weigh on neither the HTML nor the first-load JS.
 */
const ID = "g3d";

type Copy = { eyebrow: string; heading: string; intro: string };
type Cta = { browse: string; sendBoq: string };

export function GensetHero({ locale, copy, cta }: { locale: Locale; copy: Copy; cta: Cta }) {
  const x = heroText[locale];
  const models = heroModels();
  const m = models.find((g) => g.code === HERO_DEFAULT) ?? models[0];
  const parts = stageCopy(m, locale);
  const brands = [...new Set(models.map((g) => g.brand))];

  return (
    <div id={ID} data-scene="genset" data-model={m.code} data-locale={locale} className="g3d relative border-y border-border bg-surface" data-live>
      <div className="g3d-stage relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div data-part="light" className="absolute inset-0">
            <span className="hero-orb hero-orb-a" />
            <span className="hero-orb hero-orb-b" />
          </div>
          <div data-part="grid" className="hero-grid absolute inset-0" />
        </div>

        <Container className="g3d-grid relative grid items-center gap-10 pt-10 pb-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-12 lg:pt-12 lg:pb-20">
          <div data-part="copy" className="relative min-w-0">
            <div data-reveal>
              <Eyebrow>{copy.eyebrow}</Eyebrow>
            </div>
            <h2 data-reveal="words" className="g3d-h split text-3xl font-extrabold leading-[1.15] tracking-tight text-heading sm:text-4xl lg:text-[2.75rem]">
              <Words text={copy.heading} />
            </h2>

            {/* Swap area: on large screens the intro gives way to one part caption at a time, then to the card. */}
            <div className="g3d-swap relative mt-6">
              <div data-part="intro">
                <p data-reveal className="max-w-2xl text-lg leading-relaxed text-muted">
                  {copy.intro}
                </p>
                <div data-reveal className="mt-8 flex flex-wrap gap-3">
                  <Link href="/generators" data-magnetic className={buttonClass("primary", "px-6 text-base")}>
                    {cta.browse}
                    <ArrowIcon className="nudge h-4 w-4" />
                  </Link>
                  <Link href="/request-quote" className={buttonClass("secondary", "px-6 text-base")}>
                    <UploadIcon className="h-5 w-5" />
                    {cta.sendBoq}
                  </Link>
                </div>
                <p className="g3d-hint mt-8 hidden items-center gap-2 text-sm font-semibold text-muted" aria-hidden="true">
                  <span className="g3d-hint-dot" />
                  {x.hint}
                </p>
              </div>

              {/* Focusable: on small screens it is a sideways-scrolling row, so keys must be able to scroll it. */}
              <ol className="g3d-steps" aria-label={x.label} tabIndex={0}>
                {PART_KEYS.map((k, i) => (
                  <li key={k} data-step={k} className="g3d-step">
                    <span className="g3d-step-n">{String(i + 1).padStart(2, "0")}</span>
                    <h2 data-t className="text-xl font-bold text-heading lg:text-2xl">
                      {parts[k].title}
                    </h2>
                    <p data-b className="mt-2 leading-relaxed text-muted">
                      {parts[k].body}
                    </p>
                  </li>
                ))}
              </ol>

              <section data-step="dims" className="g3d-card" aria-labelledby="g3d-card-h">
                <span className="g3d-step-n">{String(PART_KEYS.length + 1).padStart(2, "0")}</span>
                <h2 id="g3d-card-h" className="text-xl font-bold text-heading lg:text-2xl">
                  {x.cardTitle}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{x.cardBody}</p>
                <div className="g3d-card-pick mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <label htmlFor="g3d-pick" className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                    {x.pick}
                  </label>
                  <a href={modelHref(m, locale)} data-g3d-model className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    {x.modelPage} <span data-g3d-code>{m.code}</span>
                    <ArrowIcon className="nudge h-4 w-4" />
                  </a>
                </div>
                {/* Enabled by genset-picker.ts; without script the card stays on the default model. */}
                <select id="g3d-pick" data-g3d-pick defaultValue={m.slug} disabled className="g3d-select mt-1.5">
                  {brands.map((b) => (
                    <optgroup key={b} label={b}>
                      {models
                        .filter((g) => g.brand === b)
                        .map((g) => (
                          <option key={g.slug} value={g.slug}>
                            {optionLabel(g, locale)}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
                <dl className="g3d-specs" aria-live="polite">
                  {specRows(m, locale).map(([k, v], i) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd dir="ltr" data-spec={i}>
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a href={sheetHref(m)} data-g3d-sheet className={buttonClass("primary", "px-5")}>
                    {x.sheet}
                  </a>
                  <Link href="/request-quote" className={buttonClass("secondary", "px-5")}>
                    {x.quote}
                  </Link>
                </div>
              </section>

              <div className="g3d-rail" aria-hidden="true">
                <span className="g3d-rail-fill" />
                {[...PART_KEYS, "dims"].map((k) => (
                  <span key={k} className="g3d-rail-dot" data-dot={k} />
                ))}
              </div>
            </div>
          </div>

          <figure data-part="visual" data-reveal="scale" className="g3d-visual relative m-0 min-w-0">
            <div className="g3d-board" dir="ltr">
              <Image
                src="/images/hero/genset-3d.webp"
                width={1500}
                height={1200}
                sizes="(min-width: 1024px) 50vw, 92vw"
                alt={x.alt}
                className="g3d-poster"
              />
              <div className="g3d-labels" aria-hidden="true">
                <span className="g3d-tag" />
                {["dim-l", "dim-w", "dim-h", "person"].map((k) => (
                  <span key={k} className="g3d-dim" data-dim={k} />
                ))}
              </div>
              <button type="button" data-g3d-play data-replay={x.replay} dir={locale === "ar" ? "rtl" : "ltr"} className="g3d-play">
                <span className="g3d-play-icon" aria-hidden="true" />
                <span data-g3d-play-label>{x.play}</span>
              </button>
            </div>
            <figcaption className="g3d-note">{x.note}</figcaption>
          </figure>
        </Container>
      </div>
      <GensetBoot id={ID} />
    </div>
  );
}
