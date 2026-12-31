import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import type { EngineFamily } from "@/lib/gensets";
import { heroModels, rangeDefault } from "@/lib/hero-models";
import { dimLabel, heroText, modelHref, optionLabel, sheetHref, specRows, viewerText } from "@/content/genset3d-copy";
import { ArrowIcon, CubeIcon } from "@/components/ui/icons";
import { buttonClass, vars } from "@/components/ui/primitives";
import { ViewerBoot } from "./ViewerBoot";

/**
 * Hero visual of the generator hub and the engine-family pages (TopicView `visual`): the range in 3D. A set at its
 * real canopy size with its dimension lines (src/components/three/genset-viewer.ts), a model picker and the
 * datasheet figures of the set on show, all from the range data.
 * Server-rendered and complete without script: the poster is a render of the opening set (public/images/hero/),
 * the card shows its figures. ViewerBoot loads the 3D set when the board is in view on large screens, or on a tap
 * (or a pick) elsewhere, and range-picker.ts swaps the card, the labels and the 3D set to the model chosen.
 */
const ID = "g3x";

/** Poster per opening set: transparent renders of the 3D scene at progress 0.86, 5:4 (see CLAUDE.md). */
const POSTER: Record<string, string> = {
  "ATA-C150": "/images/hero/genset-3d.webp",
  "ATA-P150": "/images/hero/genset-3d-p150.webp",
  "ATA-L150": "/images/hero/genset-3d-l150.webp",
  "ATA-B150": "/images/hero/genset-3d-b150.webp",
  "ATA-K36": "/images/hero/genset-3d-k36.webp",
};

export function RangeVisual({ locale: l, family }: { locale: Locale; family?: EngineFamily }) {
  const all = heroModels();
  const models = family ? all.filter((g) => g.family === family) : all;
  const m = rangeDefault(models);
  const poster = m && POSTER[m.code];
  if (!m || !poster) return null;
  const x = heroText[l];
  const v = viewerText[l];
  const brands = [...new Set(models.map((g) => g.brand))];
  const option = (g: (typeof models)[number]) => (
    <option key={g.slug} value={g.slug}>
      {optionLabel(g, l)}
    </option>
  );
  const dims: [string, string][] = [
    ["dim-l", dimLabel(m.l, l)],
    ["dim-w", dimLabel(m.w, l)],
    ["dim-h", dimLabel(m.h, l)],
    ["person", x.person],
  ];

  return (
    <div id={ID} className="g3v g3x hero-pop" data-locale={l} data-model={m.code} style={vars({ "--d": "160ms" })}>
      <figure
        dir="ltr"
        aria-label={v.label}
        className="g3d-board g3v-board m-0"
        data-code={m.code}
        data-l={m.l}
        data-w={m.w}
        data-h={m.h}
        data-cyl={m.cyl ?? undefined}
        data-layout={m.layout ?? undefined}
      >
        {/* Phones: capped (motion.css .g3x) so the intro, not the poster, stays the page's largest paint. */}
        <Image
          src={poster}
          width={1500}
          height={1200}
          alt={x.alt}
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 38rem, (min-width: 640px) 28rem, 16rem"
          className="g3d-poster"
        />
        <div className="g3d-labels" aria-hidden="true">
          {dims.map(([k, t]) => (
            <span key={k} className="g3d-dim" data-dim={k}>
              {t}
            </span>
          ))}
        </div>
        <div className="g3v-bar" dir={l === "ar" ? "rtl" : "ltr"}>
          <button type="button" data-g3v-load hidden className="g3v-load">
            <CubeIcon className="h-4 w-4" />
            {v.view}
          </button>
          <span className="g3v-hint" aria-hidden="true">
            {v.hint}
          </span>
          <span className="g3v-turns" dir="ltr">
            <button type="button" data-g3v-turn="1" aria-label={v.left}>
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" data-g3v-turn="-1" aria-label={v.right}>
              <span aria-hidden="true">›</span>
            </button>
          </span>
        </div>
        <figcaption className="g3v-note">{x.note}</figcaption>
      </figure>

      <div className="g3x-card">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <label htmlFor="g3x-pick" className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
            {x.pick}
          </label>
          <a href={modelHref(m, l)} data-g3x-model className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            {x.modelPage} <span data-g3x-code>{m.code}</span>
            <ArrowIcon className="nudge h-4 w-4" />
          </a>
        </div>
        {/* Enabled by range-picker.ts; without script the card stays on the opening set. */}
        <select id="g3x-pick" data-g3x-pick defaultValue={m.slug} disabled className="g3d-select mt-1.5">
          {brands.length > 1
            ? brands.map((b) => (
                <optgroup key={b} label={b}>
                  {models.filter((g) => g.brand === b).map(option)}
                </optgroup>
              ))
            : models.map(option)}
        </select>
        <dl className="g3d-specs g3x-specs" aria-live="polite">
          {specRows(m, l).map(([k, t], i) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd dir="ltr" data-spec={i}>
                {t}
              </dd>
            </div>
          ))}
        </dl>
        <a href={sheetHref(m)} data-g3x-sheet className={buttonClass("secondary", "mt-3 px-4 text-sm")}>
          {x.sheet}
        </a>
      </div>
      <ViewerBoot id={ID} />
    </div>
  );
}
