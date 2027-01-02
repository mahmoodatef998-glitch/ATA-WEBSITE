import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { buttonClass, vars } from "@/components/ui/primitives";
import { ArrowIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { waLink } from "@/lib/site";
import { fmt, gensetBySlug } from "@/lib/gensets";
import { splitWords } from "@/lib/words";
import { storyScenes, storyText, type StoryKey } from "@/content/home-story";
import { buildWorld } from "@/components/spark/world";
import { frameAt, VIEW } from "@/components/spark/story";
import { phoneFirstFrame, phoneFit } from "@/components/spark/fit";

/*
 * Home hero: the power story in five scenes (power → engineering → assembly → switchgear → integration), told by a
 * spark. A blueprint drawing in 3D (src/components/spark/, built in code: no model files, no WebGL) fills the screen,
 * the copy over it: the ATA-C150 at its canopy size, the canopy opening out, an ATS panel assembling itself, its door
 * opening and the changeover lever flipping, the MDBs and a building lighting up, then the photo of the finished
 * site. A rail at the screen's edge is the story's single-line diagram: a spark runs down it as the visitor scrolls
 * (or presses ↓), lighting each station.
 * - Every screen at least 520 px tall, with motion (html.story): the CSS pins the stage (motion.css, .sk) and the
 *   GSAP scene "spark" (src/components/motion/scenes.ts) plays the story as a film (src/components/spark/film.ts,
 *   rendered from this drawing by scripts/hero-film.ts) with the scroll, and runs the rail and the copy.
 * - Reduced motion and very short windows: the scenes stack under the first drawing (no script needed).
 * Server-rendered complete: the first frame of the drawing is in the HTML (an inline SVG, never the LCP element), so
 * the copy is the LCP element on every screen. One H1 (scene 1: the page topic, then the headline); the rest are H2.
 */
const pad = (n: number) => String(n).padStart(2, "0");
const MODEL = "ata-c150";

type Cta = { sendBoq: string; whatsapp: string };

function Bolt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 24" className={`sk-bolt ${className}`} aria-hidden="true">
      <path d="M10.2 0 0 13.6h6.1L4.6 24 16 9.4H9.6L10.2 0Z" fill="currentColor" />
    </svg>
  );
}

/** Single-line-diagram symbols for the rail's stations. */
function Symbol({ k }: { k: StoryKey }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="sk-sym" aria-hidden="true">
      {k === "power" ? (
        <>
          <circle cx="12" cy="12" r="8.5" {...p} />
          <path d="M7.6 12.4c1.5-3.2 2.9-3.2 4.4 0s2.9 3.2 4.4 0" {...p} />
        </>
      ) : k === "engine" ? (
        <>
          <circle cx="12" cy="12" r="8.5" {...p} />
          <circle cx="12" cy="12" r="2.6" {...p} />
          <path d="M12 3.5v3.4M12 17.1v3.4M3.5 12h3.4M17.1 12h3.4" {...p} />
        </>
      ) : k === "assembly" ? (
        <>
          <rect x="5.5" y="3.5" width="13" height="17" rx="1" {...p} />
          <path d="M8.5 7.5h7M8.5 10h7" {...p} />
          <rect x="8.5" y="13" width="2.6" height="4" {...p} />
          <rect x="12.9" y="13" width="2.6" height="4" {...p} />
        </>
      ) : k === "switchgear" ? (
        <>
          <path d="M7 3.5v3M17 3.5v3M12 20.5v-3" {...p} />
          <circle cx="7" cy="7.5" r="1" {...p} />
          <circle cx="17" cy="7.5" r="1" {...p} />
          <circle cx="12" cy="16.5" r="1" {...p} />
          <path d="M12.6 15.6 16.4 8.6" {...p} />
        </>
      ) : (
        <>
          <path d="M5 20.5V8.5l7-5 7 5v12M3.5 20.5h17" {...p} />
          <path d="M9 11h2M13 11h2M9 14.5h2M13 14.5h2M10.5 20.5v-3h3v3" {...p} />
        </>
      )}
    </svg>
  );
}

/** Headline words, each in a mask so it can rise into view. Text and spaces are unchanged for readers. */
function Headline({ text }: { text: string }) {
  const words = splitWords(text);
  return (
    <span className="sk-head">
      {words.map((w, i) => (
        <span key={`${i}-${w}`}>
          <span className="sk-w">
            <span style={vars({ "--i": i })}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

export function SparkHero({ locale, h1, intro, cta }: { locale: Locale; h1: string; intro: string; cta: Cta }) {
  const scenes = storyScenes[locale];
  const x = storyText[locale];
  const rtl = locale === "ar";
  const last = scenes.length - 1;
  const g = gensetBySlug(MODEL);
  const e = g?.enclosed;
  // The range data's canopy size (the fallback is the same set's, should the model ever lose its row).
  const dims = e?.l && e.w && e.h ? { l: e.l, w: e.w, h: e.h } : { l: 3894, w: 1355, h: 2207 };
  const world = buildWorld(dims);
  const first = frameAt(world, 0, false, rtl);
  // Small screens see the first frame as the phone film starts: closer (story.ts, `small`) and fitted (fit.ts).
  const firstSmall = phoneFirstFrame(phoneFit(world, 0, rtl));
  const labels = [dims.l, dims.w, dims.h].map((v) => `${fmt(v)} mm`);

  return (
    <section
      id="story"
      data-scene="spark"
      className="sk relative -mt-16"
      style={vars({ "--sk-first": firstSmall })}
      aria-labelledby="scene-1-h"
    >
      <div className="sk-stage">
        <span className="sk-grid" aria-hidden="true" />
        <div className="sk-art" aria-hidden="true">
          {/* The first frame (the film takes over at the first scroll); on small screens it sits at the top of its box,
              as the film does. */}
          <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} preserveAspectRatio="xMidYMin meet" data-ssr="">
            <g className="sk-shift">
              <g className="sk-g">
                {first.items.map((it, i) => (
                  <path key={i} className={it.c} d={it.d} />
                ))}
              </g>
              <image className="sk-logo" href="/brand/logo.svg" width="1" height="1" preserveAspectRatio="xMidYMid meet" transform={first.logo ?? undefined} />
              <g className="sk-dims">
                {labels.map((t, i) => {
                  const m = first.marks[i];
                  return (
                    <text key={t + i} x={m?.[0] ?? 0} y={m?.[1] ?? 0} textAnchor={i === 0 ? "middle" : "start"} direction="ltr">
                      {t}
                    </text>
                  );
                })}
              </g>
            </g>
          </svg>
          <p className="sk-model">
            <span dir="ltr">{g?.code ?? "ATA-C150"}</span> · {x.model}
          </p>
        </div>
        {/* The film and, after it, the photo of the finished site (scenes.ts puts both in: neither is in the first load). */}
        <div className="sk-reel" aria-hidden="true" />
        {/* Small screens: the paper fades in under the drawing, above the copy. */}
        <span className="sk-fade" aria-hidden="true" />

        {scenes.map((s, i) => {
          const n = i + 1;
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <article key={s.key} id={`scene-${n}`} className="sk-scene" data-i={i} aria-labelledby={`scene-${n}-h`}>
              <div className="sk-copy">
                <p className={`sk-kicker${i === 0 ? " hero-in" : ""}`} style={i === 0 ? vars({ "--d": "60ms" }) : undefined}>
                  <span className="sk-n">{pad(n)}</span>
                  <Bolt />
                  <span>{s.label}</span>
                </p>
                <Heading id={`scene-${n}-h`} className={`sk-title${i === 0 ? " sk-title-lead" : ""}`}>
                  {i === 0 ? (
                    <>
                      <span className="sk-seo hero-in" style={vars({ "--d": "120ms" })}>
                        {h1}
                      </span>
                      <span className="sr-only">{rtl ? "، " : ": "}</span>
                    </>
                  ) : null}
                  <Headline text={s.headline} />
                </Heading>
                {s.sub ? <p className="sk-sub">{s.sub}</p> : null}
                {i === 0 ? (
                  <>
                    <p className="sk-intro hero-in" style={vars({ "--d": "560ms" })}>
                      {intro}
                    </p>
                    <div className="sk-ctas hero-in" style={vars({ "--d": "680ms" })}>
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
                  </>
                ) : (
                  <>
                    <div className="sk-ctas">
                      {i === last ? (
                        <a href="#capabilities" className={buttonClass("primary", "px-6 text-base")}>
                          {x.discover}
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 5v14M6 13l6 6 6-6" />
                          </svg>
                        </a>
                      ) : null}
                      {s.link ? (
                        <Link href={s.link.href} className="sk-link group">
                          {s.link.label}
                          <ArrowIcon className="nudge h-4 w-4" />
                        </Link>
                      ) : null}
                    </div>
                  </>
                )}
              </div>
              {/* Stacked scenes (reduced motion): the station's symbol beside the copy. */}
              <span className="sk-badge" aria-hidden="true">
                <Symbol k={s.key} />
              </span>
            </article>
          );
        })}

        {/* The rail: the story's single-line diagram. The spark runs down it with the scroll; each station is a link. */}
        <nav className="sk-rail" aria-label={x.scenes}>
          <span className="sk-wire" aria-hidden="true">
            <span />
          </span>
          <span className="sk-flare" aria-hidden="true">
            <span className="sk-drip" />
          </span>
          <ol>
            {scenes.map((s, i) => (
              <li key={s.key} style={vars({ "--k": i / last })}>
                {/* Named here too: small screens show the station's symbol only. */}
                <a href={`#scene-${i + 1}`} data-sk-go={i} aria-label={`${pad(i + 1)} ${s.label}`} aria-current={i === 0 ? "step" : undefined}>
                  <span className="sk-node">
                    <Symbol k={s.key} />
                  </span>
                  <span className="sk-node-t">
                    <span className="sk-node-n">{pad(i + 1)}</span>
                    <span className="sk-node-l">{s.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <a href="#scene-2" data-sk-next className="sk-cue">
          <span>{x.scroll}</span>
          <span className="sk-cue-line" aria-hidden="true" />
        </a>
        <p className="sk-note">{x.note}</p>
      </div>
    </section>
  );
}
