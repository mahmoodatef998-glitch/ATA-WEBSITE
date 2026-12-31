import Image, { getImageProps } from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { buttonClass, vars } from "@/components/ui/primitives";
import { ArrowIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { waLink } from "@/lib/site";
import { splitWords } from "@/lib/words";
import { cineScenes, cineText, powerBlur, type CineKey } from "@/content/home-cine";

/*
 * Home hero: five full-screen scenes (power → engineering → assembly → switchgear → integration).
 * Server-rendered and complete without script; the images are the faces of a drum that the scroll turns.
 * - Every screen at least 520 px tall, with motion (html.story): the CSS pins the stage (src/app/motion.css, .cine) and
 *   the GSAP scene "cine" (src/components/motion/scenes.ts) turns the drum one face per scene, reveals each headline
 *   word by word, runs the counter and the progress line (and the scene index on wide screens), and settles on each
 *   scene. Wide screens put the copy beside the subject; small screens put it at the foot of the photo.
 * - Reduced motion and very short windows: the scenes stack as bands (wide) or cards (small screens).
 * LCP: on small screens the scene-1 photo is a ~200-byte blurred preview (ignored for LCP), so the copy stays the LCP
 * element; the sharp photo ([data-cine-hd]) fades in at the first scroll or tap. From 1024 px the <picture> loads the
 * real frame, eagerly.
 * One H1 (scene 1: the page topic, then the headline); the other scenes are H2.
 */
const W = 1536;
const H = 864;
const pad = (n: number) => String(n).padStart(2, "0");
// The photos cover the stage: on a portrait screen a 16:9 frame is drawn 16/9 of the screen height wide.
const COVER = "(min-width: 1024px) 100vw, (orientation: portrait) 178vh, 100vw";

type Cta = { sendBoq: string; whatsapp: string };

function Bolt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 24" className={`cine-bolt ${className}`} aria-hidden="true">
      <path d="M10.2 0 0 13.6h6.1L4.6 24 16 9.4H9.6L10.2 0Z" fill="currentColor" />
    </svg>
  );
}

/** Headline words, each in a mask so it can rise into view. Text and spaces are unchanged for readers. */
function Headline({ text }: { text: string }) {
  const words = splitWords(text);
  return (
    <span className="cine-head">
      {words.map((w, i) => (
        <span key={`${i}-${w}`}>
          <span className="cine-w">
            <span style={vars({ "--i": i })}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

export function CineHero({ locale, h1, intro, cta }: { locale: Locale; h1: string; intro: string; cta: Cta }) {
  const scenes = cineScenes[locale];
  const x = cineText[locale];
  const rtl = locale === "ar";
  const src = (k: CineKey) => `/images/hero/scene-${k}${rtl ? "-rtl" : ""}.webp`;
  const last = scenes.length - 1;
  // Scene 1 from 1024 px: the real frame. Below that the <img> keeps the blurred preview (see the note above).
  const lead = getImageProps({ src: src("power"), alt: "", width: W, height: H, sizes: "100vw" }).props;

  return (
    <section id="cine" data-scene="cine" data-night className="cine relative -mt-16" aria-labelledby="scene-1-h">
      <div className="cine-stage">
        {scenes.map((s, i) => {
          const n = i + 1;
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <article key={s.key} id={`scene-${n}`} className="cine-scene" data-i={i} aria-labelledby={`scene-${n}-h`}>
              <div className="cine-media">
                <div className="cine-face">
                  {i === 0 ? (
                    <>
                    <picture>
                      <source media="(min-width: 1024px)" srcSet={lead.srcSet} sizes="100vw" />
                      <img
                        src={powerBlur[locale]}
                        alt={s.alt}
                        width={W}
                        height={H}
                        fetchPriority="high"
                        decoding="async"
                        className="cine-img cine-img-lead"
                        style={{ objectPosition: s.focus }}
                      />
                    </picture>
                    {/* Small screens: the sharp frame, given its srcset at the first scroll or tap (scenes.ts). */}
                    {/* eslint-disable-next-line @next/next/no-img-element -- optimised srcset from getImageProps, set late on purpose */}
                    <img
                      src={powerBlur[locale]}
                      data-cine-hd
                      data-srcset={lead.srcSet}
                      data-sizes={COVER}
                      alt=""
                      width={W}
                      height={H}
                      decoding="async"
                      className="cine-img cine-img-hd"
                      style={{ objectPosition: s.focus }}
                    />
                    </>
                  ) : (
                    <Image
                      src={src(s.key)}
                      alt={s.alt}
                      width={W}
                      height={H}
                      sizes={COVER}
                      fetchPriority="low"
                      className="cine-img"
                      style={{ objectPosition: s.focus }}
                    />
                  )}
                </div>
                <span className="cine-shade" aria-hidden="true" />
              </div>

              <div className="cine-copy">
                <p className={`cine-kicker${i === 0 ? " hero-in" : ""}`} style={i === 0 ? vars({ "--d": "60ms" }) : undefined}>
                  <span className="cine-n">{pad(n)}</span>
                  <Bolt />
                  <span>{s.label}</span>
                </p>
                <Heading id={`scene-${n}-h`} className={`cine-title${i === 0 ? " cine-title-lead" : ""}`}>
                  {i === 0 ? (
                    <>
                      <span className="cine-seo hero-in" style={vars({ "--d": "120ms" })}>
                        {h1}
                      </span>
                      <span className="sr-only">{rtl ? "، " : ": "}</span>
                    </>
                  ) : null}
                  <Headline text={s.headline} />
                </Heading>
                <p className={`cine-sub${i === 0 ? " hero-in" : ""}`} style={i === 0 ? vars({ "--d": "560ms" }) : undefined}>
                  {s.sub}
                </p>
                {i === 0 ? (
                  <>
                    <p className="cine-intro hero-in" style={vars({ "--d": "680ms" })}>
                      {intro}
                    </p>
                    <div className="cine-ctas hero-in" style={vars({ "--d": "800ms" })}>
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
                    {s.detail ? <p className="cine-detail">{s.detail}</p> : null}
                    <div className="cine-ctas">
                      {i === last ? (
                        <a href="#capabilities" className={buttonClass("primary", "px-6 text-base")}>
                          {x.discover}
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 5v14M6 13l6 6 6-6" />
                          </svg>
                        </a>
                      ) : null}
                      {s.link ? (
                        <Link href={s.link.href} className="cine-link group">
                          {s.link.label}
                          <ArrowIcon className="nudge h-4 w-4" />
                        </Link>
                      ) : null}
                    </div>
                  </>
                )}
              </div>

              {/* Small screens: the scene-1 photo after the copy (its blurred preview sits behind the copy). */}
              {i === 0 ? (
                <figure className="cine-still">
                  <Image src={src("power")} alt="" width={W} height={H} sizes="92vw" className="cine-img" style={{ objectPosition: s.focus }} />
                </figure>
              ) : null}
            </article>
          );
        })}

        <span className="cine-veil" aria-hidden="true" />

        {/* Pinned stage only: counter, scene index, progress, scroll cue, image note. */}
        <div className="cine-hud">
          <p className="cine-count" aria-hidden="true">
            <span data-cine-cur>01</span>
            <span className="cine-count-of">/ {pad(scenes.length)}</span>
          </p>
          <span className="cine-progress" aria-hidden="true">
            <span />
          </span>
          <nav className="cine-index" aria-label={x.scenes}>
            <ol>
              {scenes.map((s, i) => (
                <li key={s.key}>
                  <a href={`#scene-${i + 1}`} data-cine-go={i} aria-current={i === 0 ? "step" : undefined}>
                    <span className="cine-index-n">{pad(i + 1)}</span>
                    <span className="cine-index-l">{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <a href="#scene-2" data-cine-next className="cine-scroll">
            <span>{x.scroll}</span>
            <span className="cine-scroll-line" aria-hidden="true" />
          </a>
          <p className="cine-note">{x.note}</p>
        </div>
      </div>
    </section>
  );
}
