/**
 * The home hero's story, as a function of the scroll position p (0 → 4, one unit per scene):
 *   0 Power        the set in its canopy, with its real size (dimension lines); current rises in the alternator
 *   1 Engineering  the canopy opens out around the set: radiator, engine, alternator, controller
 *   2 Assembly     the panel arrives in parts (door, breakers, busbars, plate) and assembles itself
 *   3 Switchgear   the door swings open, the current reaches the panel, the changeover lever flips, the MDBs light
 *                  (the set steps out of this close view, so it never sits under the copy)
 *   4 Integration  the camera pulls back: current runs on to the building and its floors light up in turn
 * The camera moves between one key view per scene; small screens frame the subject tighter.
 */
import { render, slice, type Cam, type Pose, type Scene, type V3 } from "./engine";
import type { World } from "./world";

/** The drawing's own units (the SVG viewBox). */
export const VIEW = { w: 1200, h: 1000 } as const;

/**
 * The full-bleed window, in VIEW units: on wide screens the stage shows this 16:9 rect, scaled to cover it
 * (motion.css, .sk-art), with the view's centre at 62 % of the width so the copy can sit at the inline start. The
 * photo of the finished site (public/images/hero/site-real.webp) was made from a render of the last frame in exactly
 * this rect, so the drawing and the photo line up. Right-to-left pages mirror it about the view's centre.
 */
export const FRAME = { x: -516, y: 3.4, w: 1800, h: 1012.5 } as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** 0 before a, 1 after b, eased in between. */
const ramp = (p: number, a: number, b: number) => {
  const k = clamp01((p - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

type Key = { t: V3; yaw: number; pitch: number; dist: number; zoom: number; small: number };

function keys(w: World): Key[] {
  const { L, P, pw, B, bw } = w.at;
  return [
    { t: [L * 0.5, 1.0, 0], yaw: 34, pitch: 17, dist: 12, zoom: 142, small: 1.3 },
    { t: [L * 0.55, 1.0, 0], yaw: 54, pitch: 27, dist: 8.5, zoom: 162, small: 1.3 },
    { t: [P + pw / 2, 1.05, 0.55], yaw: -32, pitch: 13, dist: 9, zoom: 215, small: 1.22 },
    { t: [P + 1.45, 1.1, 0.25], yaw: -6, pitch: 10, dist: 7, zoom: 214, small: 1.05 },
    { t: [(B + bw) / 2, 2.4, -1], yaw: 30, pitch: 23, dist: 34, zoom: 50, small: 1 },
  ];
}

/** The camera at p; `small` frames the subject tighter (phones), `mirror` for right-to-left pages. */
export function camAt(w: World, p: number, small: boolean, mirror: boolean): Cam {
  const k = keys(w);
  const i = Math.min(k.length - 2, Math.max(0, Math.floor(p)));
  const f = ramp(p - i, 0, 1);
  const a = k[i];
  const b = k[i + 1];
  const m = (x: number, y: number) => mix(x, y, f);
  return {
    t: [m(a.t[0], b.t[0]), m(a.t[1], b.t[1]), m(a.t[2], b.t[2])],
    yaw: m(a.yaw, b.yaw),
    pitch: m(a.pitch, b.pitch),
    dist: m(a.dist, b.dist),
    zoom: m(a.zoom, b.zoom) * (small ? m(a.small, b.small) : 1),
    cx: VIEW.w / 2,
    cy: VIEW.h * 0.54,
    mirror,
    w: VIEW.w,
  };
}

/** What is open, energised or lit at p. */
export function stateAt(p: number) {
  return {
    p,
    canopy: ramp(p, 0.3, 1) - ramp(p, 1.55, 2.3),
    dims: 1 - ramp(p, 0.12, 0.5),
    gen: ramp(p, 0.5, 0.8),
    panel: 1 - ramp(p, 1.25, 2),
    door: ramp(p, 2.2, 2.75),
    toPanel: ramp(p, 2.5, 2.98),
    lever: ramp(p, 2.96, 3.08),
    toBuilding: ramp(p, 3.12, 3.68),
    floors: ramp(p, 3.66, 3.98),
  };
}
export type State = ReturnType<typeof stateAt>;

function poses(w: World, st: State): Record<string, Pose> {
  const c = st.canopy;
  const ghostCanopy = c > 0.12;
  const out = 0.9 * c;
  const inside = c < 0.04; // the set's insides show only once the canopy opens
  // Scene 4 frames the panel close up: the set, at the edge of the view, would sit under the copy, so it steps out
  // (behind the beam, scenes.ts) and back in on the way to scene 5; its cable still brings the current in.
  const aside = st.p > 2.5 && st.p < 3.5;
  const pp = st.panel; // 1 = in parts, 0 = assembled
  const early = pp > 0.98; // before the panel's scene it waits as a blueprint
  const away = st.p < 1.15; // and before that it is not drawn at all (scenes 1–2 stay on the set)
  const bld = st.p < 3.12 ? "hide" : st.p < 3.5 ? "ghost" : "on";
  const hotGen = st.gen > 0.5;
  const busHot = st.lever > 0.5;
  const doorPivot: V3 = [w.at.P, 0, 0.315];
  const leverPivot: V3 = [w.at.P + w.at.pw / 2, 1.12, -0.08];
  const r: Record<string, Pose> = {
    "cw-f": { t: [0, 0, out], ghost: ghostCanopy, hide: aside },
    "cw-b": { t: [0, 0, -out], ghost: ghostCanopy, hide: aside },
    "cw-l": { t: [-out, 0, 0], ghost: ghostCanopy, hide: aside },
    "cw-r": { t: [out, 0, 0], ghost: ghostCanopy, hide: aside },
    roof: { t: [0, 1.25 * c, 0], ghost: ghostCanopy, hide: aside },
    base: { hide: aside },
    rad: { hide: inside },
    eng: { hide: inside },
    alt: { hide: inside, hot: hotGen },
    ctl: { hide: inside, hot: hotGen },
    sh: { hide: away, ghost: early, hot: busHot },
    plate: { hide: away, t: [0, 0, 0.55 * pp], ghost: early },
    bus: { hide: away, t: [0, 0, 1.0 * pp], ghost: early, hot: busHot },
    brk: { hide: away, t: [0, 0, 1.45 * pp], ghost: early },
    lever: { hide: away, t: [0, 0, 1.45 * pp], ghost: early, rot: { axis: 2, pivot: leverPivot, deg: mix(38, -38, st.lever) }, hot: busHot },
    door: { hide: away, t: [0, 0, 2.0 * pp], ghost: early, rot: { axis: 1, pivot: doorPivot, deg: -100 * st.door }, hot: busHot },
    mdb: { hide: away, ghost: st.toPanel < 0.4, hot: st.lever > 0.9 },
  };
  for (let k = 0; k < 5; k++) r[`f${k}`] = { hide: bld === "hide", ghost: bld === "ghost", hot: st.floors > (k + 0.5) / 5 };
  return r;
}

const TAIL = 0.9;

/** One frame of the story, plus where the spark's head is (if it is on a cable). */
export function frameAt(w: World, p: number, small: boolean, mirror: boolean) {
  const st = stateAt(p);
  const under: Scene["under"] = w.grid.map((g) => ["gr", g]);
  const over: Scene["over"] = [];
  const cables = [
    [w.cables.genToPanel, st.toPanel],
    [w.cables.toBuilding, st.toBuilding],
  ] as const;
  let head: V3 | null = null;
  for (const [cb, f] of cables) {
    under.push(["cb", cb.pts]);
    if (f <= 0) continue;
    const s = f * cb.len;
    under.push(["cb hot", slice(cb, 0, s)]);
    if (f < 1) {
      over.push(["tail", slice(cb, s - TAIL, s)]);
      head = slice(cb, s - 0.01, s)[1] ?? null;
    }
  }
  if (st.dims > 0.02) for (const d of w.dims) over.push(["dim", d]);
  const scene: Scene = { solids: w.solids, under, over, logo: w.logo, marks: [...w.marks, head ?? [0, -99, 0]] };
  const fr = render(scene, poses(w, st), camAt(w, p, small, mirror));
  const spark = head ? fr.marks[3] : null;
  return { ...fr, marks: fr.marks.slice(0, 3), spark, st };
}
