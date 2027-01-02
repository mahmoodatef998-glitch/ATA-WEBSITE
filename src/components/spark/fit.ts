/**
 * Phones: each scene's drawing fitted to the room the copy leaves it (the film's phone frames, scripts/hero-film.ts),
 * and the server-drawn first frame moved to match (SparkHero). In the drawing's units (story.ts VIEW).
 */
import { frameAt, VIEW } from "./story";
import type { World } from "./world";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export type Fit = { f: number; x: number; y: number };
export const NO_FIT: Fit = { f: 1, x: 0, y: 0 };

/** The room for the subject on phones, in the drawing's units: clear of the note at the top, a margin around. */
const ROOM = { x0: 36, x1: VIEW.w - 36, y0: 120, y1: VIEW.h - 24 } as const;
/** What may stand a little past the frame and still count (an open door, a lifted roof). */
const OVER = 120;
/** Solid parts and dimension lines; not the grid or the cables. */
const SOLID = /^(?:[bckms]\d|dim\b)/;

type Frame = ReturnType<typeof frameAt>;

/** The box around a frame's subject, in the drawing's units, or null if there is none. */
export function subject(fr: Frame) {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const it of fr.items) {
    if (!SOLID.test(it.c)) continue;
    const v = it.d.match(/-?\d+(?:\.\d+)?/g);
    if (!v) continue;
    let [a, b, c, d] = [Infinity, Infinity, -Infinity, -Infinity];
    for (let j = 0; j + 1 < v.length; j += 2) {
      a = Math.min(a, +v[j]);
      c = Math.max(c, +v[j]);
      b = Math.min(b, +v[j + 1]);
      d = Math.max(d, +v[j + 1]);
    }
    const cx = (a + c) / 2;
    const cy = (b + d) / 2;
    if (cx < -OVER || cx > VIEW.w + OVER || cy < -OVER || cy > VIEW.h + OVER) continue;
    [x0, y0, x1, y1] = [Math.min(x0, a), Math.min(y0, b), Math.max(x1, c), Math.max(y1, d)];
  }
  // The dimension labels (30 units tall, about 150 wide on phones): the first centred on its mark, the others to its
  // right (left to right on both pages).
  if (fr.st.dims > 0.5)
    fr.marks.forEach((m, i) => {
      if (!m) return;
      const [a, c] = i === 0 ? [m[0] - 80, m[0] + 80] : [m[0], m[0] + 150];
      [x0, y0, x1, y1] = [Math.min(x0, a), Math.min(y0, m[1] - 28), Math.max(x1, c), Math.max(y1, m[1] + 8)];
    });
  if (!Number.isFinite(x0)) return null;
  return { x0: Math.max(-OVER, x0), y0: Math.max(-OVER, y0), x1: Math.min(VIEW.w + OVER, x1), y1: Math.min(VIEW.h + OVER, y1) };
}

/** Scene i on phones: the scale and shift (in the drawing's units) that fit its subject to the room. */
export function phoneFit(w: World, i: number, rtl: boolean): Fit {
  const b = subject(frameAt(w, i, true, rtl));
  if (!b) return NO_FIT;
  const f = Math.min(1.75, Math.max(0.8, Math.min((ROOM.x1 - ROOM.x0) / (b.x1 - b.x0), (ROOM.y1 - ROOM.y0) / (b.y1 - b.y0))));
  return { f, x: (ROOM.x0 + ROOM.x1) / 2 - (f * (b.x0 + b.x1)) / 2, y: (ROOM.y0 + ROOM.y1) / 2 - (f * (b.y0 + b.y1)) / 2 };
}

/** The phone fit at story position p: from one scene's to the next, with the camera's ease (story.ts camAt). */
export function phoneFitAt(fits: Fit[], p: number): Fit {
  const j = Math.min(fits.length - 2, Math.max(0, Math.floor(p)));
  const k0 = clamp01(p - j);
  const k = k0 * k0 * (3 - 2 * k0);
  const a = fits[j];
  const b = fits[j + 1];
  return { f: a.f + (b.f - a.f) * k, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}

/** The SVG transform for a fit. */
export const fitTransform = (t: Fit) => `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) scale(${t.f.toFixed(4)})`;

/**
 * The first frame on phones, as a CSS transform of the server-drawn first frame (drawn with the wide-screen camera):
 * the phone camera is the same view scaled about the projection centre (story.ts camAt, `small`), then the fit.
 */
export function phoneFirstFrame(fit: Fit, small = 1.3) {
  const cx = VIEW.w / 2;
  const cy = VIEW.h * 0.54;
  const a = fit.f * small;
  const e = fit.x + fit.f * cx * (1 - small);
  const f = fit.y + fit.f * cy * (1 - small);
  return `matrix(${a.toFixed(4)}, 0, 0, ${a.toFixed(4)}, ${e.toFixed(2)}, ${f.toFixed(2)})`;
}
