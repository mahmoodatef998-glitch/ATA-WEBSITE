import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { buildStory } from "@/content/build";
import { Container, Eyebrow, Words, buttonClass, vars } from "@/components/ui/primitives";
import { ArrowIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { waLink } from "@/lib/site";
import { fmt, rangeOf } from "@/lib/gensets";

/*
 * Home hero: "the layers of a set". Server-rendered; the GSAP scene "build" (src/components/motion/scenes.ts)
 * scrubs it while the stage stays pinned by CSS sticky (src/app/motion.css, .build), so nothing moves when the
 * script arrives. Stages: 1 the set turns into its own blueprint while the kVA range runs, 2 the canopy lifts and
 * the engine, alternator, radiator and base tank draw in, 3 the controller comes forward, 4 the canopy closes and
 * the noise rings die away, 5 the ATS panel and the cable to it draw and current flows.
 * Without the scene (reduced motion, small or short screens) it is a plain hero with the steps as a row of cards.
 *
 * Drawing space: the board is 750 × 600; the set (public/images/hero/genset.webp, 750 × 494, a cut-out of
 * the product render) sits at its foot (y 106). Canopy = y 0–378 of the set, base frame = 378–494.
 * In stage 5 the set scales to 0.7 from its bottom-left corner and the ATS panel stands to its right.
 */
const GEN_Y = 106;

type Copy = { eyebrow: string; h1: string; intro: string };
type Cta = { sendBoq: string; whatsapp: string };

export function BuildHero({ locale, copy, cta }: { locale: Locale; copy: Copy; cta: Cta }) {
  const b = buildStory[locale];
  const R = rangeOf();
  const img = { src: "/images/hero/genset.webp", width: 750, height: 494, sizes: "(min-width: 1024px) 46vw, 92vw" };
  const lines = { ...img, src: "/images/hero/genset-lines.webp" };

  return (
    <div data-scene="build" className="build relative -mt-16 border-b border-border bg-surface" data-live>
      <div className="build-stage relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div data-part="light" className="absolute inset-0">
            <span className="hero-orb hero-orb-a" />
            <span className="hero-orb hero-orb-b" />
          </div>
          <div data-part="grid" className="hero-grid absolute inset-0" />
        </div>

        <Container className="build-grid relative grid items-center gap-10 pt-10 pb-16 lg:grid-cols-[1fr_1.12fr] lg:gap-14 lg:pt-12 lg:pb-20">
          <div data-part="copy" className="relative min-w-0">
            <div className="hero-in" style={vars({ "--d": "80ms" })}>
              <Eyebrow>{copy.eyebrow}</Eyebrow>
            </div>
            <h1 className="split split-in text-4xl font-extrabold leading-[1.12] tracking-tight text-heading sm:text-5xl lg:text-[3.2rem]" style={vars({ "--d": "160ms" })}>
              <Words text={copy.h1} />
            </h1>

            {/* Swap area: the intro and CTAs give way to the step captions while the scene runs. */}
            <div className="build-swap relative mt-6">
              <div data-part="intro">
                <p className="hero-in max-w-2xl text-lg leading-relaxed text-muted" style={vars({ "--d": "520ms" })}>
                  {copy.intro}
                </p>
                <div className="hero-in mt-8 flex flex-wrap gap-3" style={vars({ "--d": "680ms" })}>
                  <Link href="/request-quote" data-magnetic className={buttonClass("primary", "px-6 text-base")}>
                    <UploadIcon className="h-5 w-5" />
                    {cta.sendBoq}
                    <ArrowIcon className="nudge h-4 w-4" />
                  </Link>
                  <a href={waLink()} data-track="whatsapp" data-label="home-hero" target="_blank" rel="nofollow noopener" data-magnetic className={buttonClass("whatsapp", "px-6 text-base")}>
                    <WhatsAppIcon className="h-5 w-5" />
                    {cta.whatsapp}
                  </a>
                </div>
                <p className="build-hint hero-in mt-8 hidden items-center gap-2 text-sm font-semibold text-muted" style={vars({ "--d": "1100ms" })} aria-hidden="true">
                  <span className="build-hint-dot" />
                  {b.hint}
                </p>
              </div>
              {/* Focusable: on small screens it is a sideways-scrolling row, so keys must be able to scroll it. */}
              <ol className="build-steps" aria-label={b.label} tabIndex={0}>
                {b.steps.map((s, i) => (
                  <li key={s.title} data-step={i} className="build-step">
                    <span className="build-step-n">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="text-xl font-bold text-heading lg:text-2xl">{s.title}</h2>
                    <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                    {i === b.steps.length - 1 ? (
                      <Link href="/request-quote" className={buttonClass("primary", "build-step-cta mt-5 px-5")}>
                        <UploadIcon className="h-5 w-5" />
                        {cta.sendBoq}
                        <ArrowIcon className="nudge h-4 w-4" />
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ol>
              <div className="build-rail" aria-hidden="true">
                <span className="build-rail-fill" />
                {b.steps.map((s, i) => (
                  <span key={s.title} className="build-rail-dot" data-dot={i} />
                ))}
              </div>
            </div>
          </div>

          <figure data-part="visual" className="build-visual hero-pop relative m-0 min-w-0" style={vars({ "--d": "180ms" })}>
            <div className="build-board" dir="ltr">
              <div className="build-board-bg" aria-hidden="true" />
              <svg className="build-svg build-back" viewBox="0 0 750 600" aria-hidden="true" focusable="false">
                <Waves />
                <Dims />
                <g className="b-ats">
                  <AtsPanel />
                </g>
              </svg>

              <div className="build-gen">
                <div className="build-shadow" aria-hidden="true" />
                <div className="build-layer build-base">
                  <Image {...img} alt="" aria-hidden="true" className="build-photo" />
                  <Image {...lines} alt="" aria-hidden="true" loading="lazy" className="build-lines" />
                </div>
                <svg className="build-svg build-inside" viewBox="0 0 750 494" aria-hidden="true" focusable="false">
                  <Inside />
                </svg>
                <div className="build-layer build-canopy">
                  <Image {...img} alt={b.alt} priority fetchPriority="high" className="build-photo" />
                  <Image {...lines} alt="" aria-hidden="true" loading="lazy" className="build-lines" />
                </div>
                <div className="build-zoom" aria-hidden="true">
                  <Image {...img} alt="" className="build-zoom-img" />
                </div>
              </div>

              <svg className="build-svg build-front" viewBox="0 0 750 600" aria-hidden="true" focusable="false">
                <Link2 />
              </svg>

              <div className="build-tags" aria-hidden="true">
                <Tag at={[2, 52]} part="2">{b.parts.radiator}</Tag>
                <Tag at={[30, 45]} part="2">{b.parts.engine}</Tag>
                <Tag at={[62, 58]} part="2">{b.parts.alternator}</Tag>
                <Tag at={[34, 90]} part="2">{b.parts.tank}</Tag>
                <Tag at={[40, 2]} part="3">{b.parts.controller}</Tag>
                <Tag at={[70, 34]} part="5">{b.parts.panel}</Tag>
                <span className="build-kva" data-part="kva" data-from={R.min} data-to={R.max} style={{ left: "0%", top: "0%" }}>
                  <b className="tabular-nums" data-kva-n>
                    {fmt(R.min)}–{fmt(R.max)}
                  </b>{" "}
                  kVA
                </span>
              </div>
            </div>
            <figcaption className="build-note">{b.note}</figcaption>
          </figure>
        </Container>
      </div>
    </div>
  );
}

function Tag({ at, part, children }: { at: [number, number]; part: string; children: ReactNode }) {
  return (
    <span className="build-tag" data-tag={part} style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>
      <span className="build-tag-dot" />
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- drawings (stroke-only) */

/** Stage 1: overall length and height, drawn around the set. */
function Dims() {
  const y0 = GEN_Y + 4;
  const y1 = GEN_Y + 494;
  const yl = GEN_Y - 22;
  return (
    <g className="b-dims">
      <path d={`M4 ${yl}H682M4 ${yl - 10}v20M682 ${yl - 10}v20`} />
      <path d={`M-18 ${y0}V${y1}M-28 ${y0}h20M-28 ${y1}h20`} />
      <path d={`M4 ${yl}l12-5v10zM682 ${yl}l-12-5v10z`} className="b-fill" />
      <path d={`M-18 ${y0}l-5 12h10zM-18 ${y1}l-5-12h10z`} className="b-fill" />
    </g>
  );
}

/** Stage 4: engine noise rings, damped as the canopy closes. */
function Waves() {
  return (
    <g className="b-waves">
      {[150, 215, 280].map((r) => (
        <path key={r} d={`M${330 - r} ${GEN_Y + 230}a${r} ${r} 0 0 1 ${2 * r} 0`} />
      ))}
    </g>
  );
}

/** Stage 2: what the canopy hides. Coordinates in the set's own space (750 × 494). */
function Inside() {
  const avm = [232, 404, 506, 606];
  return (
    <g className="b-inside">
      {/* radiator, top tank, fan and shroud */}
      <rect x="20" y="40" width="80" height="320" rx="4" />
      <rect x="14" y="28" width="92" height="14" rx="3" />
      <path d={Array.from({ length: 20 }, (_, i) => `M30 ${56 + i * 15}h60`).join("")} className="b-thin" />
      <path d="M104 132q36-6 36 0v136q0 6-36 0" />
      <circle cx="140" cy="200" r="58" />
      <circle cx="140" cy="200" r="9" />
      <path d="M140 191c2-22 14-38 26-44M149 200c22 2 38 14 44 26M140 209c-2 22-14 38-26 44M131 200c-22-2-38-14-44-26" />
      {/* belt from crank pulley to fan */}
      <circle cx="182" cy="298" r="22" />
      <path d="M163 287l-28-80M199 286l-48-84" className="b-thin" />
      {/* engine: rocker cover, head, block, sump */}
      <rect x="214" y="86" width="204" height="26" rx="9" />
      <path d={Array.from({ length: 6 }, (_, i) => `M${238 + i * 32} 99h8`).join("")} />
      <rect x="202" y="112" width="228" height="40" rx="6" />
      <rect x="190" y="152" width="252" height="188" rx="10" />
      <path d="M200 340h232l-14 26H214z" />
      <path d="M208 172H426" />
      <path d={Array.from({ length: 6 }, (_, i) => `M${228 + i * 36} 172v14`).join("")} className="b-thin" />
      <rect x="250" y="292" width="22" height="36" rx="5" />
      <rect x="280" y="292" width="22" height="36" rx="5" />
      <rect x="330" y="296" width="18" height="30" rx="4" />
      <rect x="392" y="286" width="40" height="26" rx="9" />
      {/* turbo and exhaust to the outlet on the right */}
      <path d="M426 172c18 0 30-14 34-34" />
      <circle cx="466" cy="112" r="26" />
      <path d="M466 112m-12 0a12 12 0 1 1 12 12" />
      <path d="M466 86V58H628q30 0 30 30V348q0 24 24 24" className="b-exhaust" />
      {/* bell housing and alternator */}
      <path d="M442 160l30 14v156l-30 12z" />
      <rect x="472" y="168" width="148" height="176" rx="26" />
      <path d="M502 176v160M560 176v160" className="b-thin" />
      <path d={Array.from({ length: 4 }, (_, i) => `M${592 + i * 7} 214v84`).join("")} className="b-thin" />
      <rect x="506" y="128" width="80" height="40" rx="4" />
      <circle cx="526" cy="148" r="4" />
      <circle cx="546" cy="148" r="4" />
      <circle cx="566" cy="148" r="4" />
      {/* output breaker and the cable to it */}
      <rect x="612" y="118" width="46" height="62" rx="4" />
      <path d="M626 140v18" />
      <path d="M586 140h26" className="b-volt" />
      {/* base rails, anti-vibration mounts, battery */}
      <path d="M8 378H682" />
      <path d={avm.map((x) => `M${x - 14} 366h28M${x - 10} 352h20M${x - 8} 352l4 7l4-7l4 7l4-7`).join("")} className="b-thin" />
      <rect x="118" y="330" width="44" height="30" rx="3" />
      <path d="M128 326v4M152 326v4M126 345h8M148 345h8M152 341v8" className="b-thin" />
      {/* base fuel tank */}
      <rect x="40" y="392" width="600" height="70" rx="6" className="b-dash" />
      <path d="M52 436H628" className="b-thin" />
    </g>
  );
}

/** Stage 5: the floor-standing changeover panel the set feeds, with the mains coming in on top. */
function AtsPanel() {
  return (
    <g>
      <rect x="572" y="250" width="150" height="300" rx="6" />
      <rect x="566" y="550" width="162" height="14" rx="3" />
      <rect x="590" y="272" width="46" height="32" rx="3" />
      <circle cx="660" cy="288" r="5" />
      <circle cx="680" cy="288" r="5" />
      <circle cx="700" cy="288" r="5" />
      <rect x="604" y="326" width="86" height="16" rx="2" className="b-thin" />
      <path d="M604 392h28M690 392h-28" />
      <path d="M632 392l22 20" className="b-volt" />
      <path d="M604 392v40M690 392v40M647 412v60" className="b-thin" />
      <path d="M708 380v40" />
      <path d={Array.from({ length: 5 }, (_, i) => `M600 ${508 + i * 8}h94`).join("")} className="b-thin" />
      <circle cx="647" cy="150" r="16" />
      <path d="M637 150c3-7 7-7 10 0s7 7 10 0" />
      <path d="M647 166V250" />
      <path d="M641 236l6 12 6-12" />
    </g>
  );
}

/** Stage 5: cable from the scaled-down set's output to the ATS, with current running on it. */
function Link2() {
  const cable = "M478 514H526q14 0 14-14V422q0-14 14-14H572";
  return (
    <g className="b-link">
      <path d={cable} />
      <g className="flow b-flow">
        <path d={cable} />
        <path d="M647 168V250" />
      </g>
    </g>
  );
}
