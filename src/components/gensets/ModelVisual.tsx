import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import type { Genset } from "@/lib/gensets";
import { photoNote, type Photo } from "@/lib/photos";
import { dimLabel, heroText, viewerText } from "@/content/genset3d-copy";
import { CubeIcon } from "@/components/ui/icons";
import { ViewerBoot } from "./ViewerBoot";

/**
 * Model page visual. Sets with canopy dimensions get a 3D board: the illustrative photo first (it stays for no
 * WebGL), then the hand-turned 3D set at its real size (src/components/three/genset-viewer.ts), loaded by
 * ViewerBoot on large screens when the board is in view and on a tap elsewhere. Container builds keep the photo.
 */
export function ModelVisual({ locale: l, g, photo }: { locale: Locale; g: Genset; photo: Photo }) {
  const e = g.enclosed;
  const img = (cls: string) => (
    <Image src={photo.src} width={photo.w} height={photo.h} alt={photo.alt[l]} priority fetchPriority="high" sizes="(min-width: 640px) 34rem, 86vw" className={cls} />
  );
  if (!e?.l || !e.w || !e.h) {
    return (
      <figure className="relative m-0 overflow-hidden rounded-xl bg-surface">
        {img("block h-auto w-full")}
        <figcaption className="absolute bottom-1.5 end-1.5 rounded bg-brand-900/60 px-1.5 py-0.5 text-[0.625rem] text-white">{photoNote[l]}</figcaption>
      </figure>
    );
  }
  const x = viewerText[l];
  const id = `g3v-${g.slug}`;
  const dims: [string, string][] = [
    ["dim-l", dimLabel(e.l, l)],
    ["dim-w", dimLabel(e.w, l)],
    ["dim-h", dimLabel(e.h, l)],
    ["person", heroText[l].person],
  ];
  return (
    <div id={id} className="g3v">
      <figure
        dir="ltr"
        aria-label={x.label}
        className="g3d-board g3v-board m-0"
        data-code={g.code}
        data-l={e.l}
        data-w={e.w}
        data-h={e.h}
        data-cyl={g.engine.cylinders ?? undefined}
        data-layout={g.engine.layout ?? undefined}
      >
        {img("g3d-poster")}
        <div className="g3d-labels" aria-hidden="true">
          {dims.map(([k, v]) => (
            <span key={k} className="g3d-dim" data-dim={k}>
              {v}
            </span>
          ))}
        </div>
        <div className="g3v-bar" dir={l === "ar" ? "rtl" : "ltr"}>
          <button type="button" data-g3v-load hidden className="g3v-load">
            <CubeIcon className="h-4 w-4" />
            {x.view}
          </button>
          <span className="g3v-hint" aria-hidden="true">
            {x.hint}
          </span>
          <span className="g3v-turns" dir="ltr">
            <button type="button" data-g3v-turn="1" aria-label={x.left}>
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" data-g3v-turn="-1" aria-label={x.right}>
              <span aria-hidden="true">›</span>
            </button>
          </span>
        </div>
        <figcaption className="g3v-note">{photoNote[l]}</figcaption>
      </figure>
      <ViewerBoot id={id} />
    </div>
  );
}
