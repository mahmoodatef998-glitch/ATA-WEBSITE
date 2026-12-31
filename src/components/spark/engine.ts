/**
 * A small 3D → SVG projector for the home hero's blueprint drawings (SparkHero.tsx). No WebGL and no model files:
 * the solids are boxes and prisms built in code (world.ts), projected with a perspective camera, culled, shaded in
 * five steps and painted back to front. The same code renders the first frame on the server (so the drawing is
 * there without script) and every frame of the scroll story in the browser (src/components/motion/scenes.ts).
 * Pure functions, no DOM.
 */
export type V3 = readonly [number, number, number];
type M3 = [number, number, number];

/** Material families; each has five CSS shades (motion.css, .sk-art). */
export type Tone = "m" | "k" | "c" | "s" | "b";

/** A mark drawn on one face, in that face's own (u, v) square: u to the right, v up, both 0 → 1. */
export type Decal = { face: number; cls: string; pts: readonly (readonly [number, number])[]; closed?: boolean };

export type Solid = {
  /** Animation group: its pose (offset, rotation, ghost, energised) comes from the story state. */
  part: string;
  tone: Tone;
  v: V3[];
  /** Polygons as vertex indices, counter-clockwise seen from outside. */
  f: number[][];
  /** Per face: [origin, u end, v end] vertex indices, for decals. */
  uv?: (readonly [number, number, number])[];
  decals?: Decal[];
};

export type Pose = {
  t?: V3;
  rot?: { axis: 0 | 1 | 2; pivot: V3; deg: number };
  /** Wireframe only (dashed), for parts that are not there yet or are shown "x-ray". */
  ghost?: boolean;
  /** Energised: cyan edges. */
  hot?: boolean;
  hide?: boolean;
};

export type Cam = {
  /** The point the camera looks at, and where it lands on screen (cx, cy). */
  t: V3;
  yaw: number;
  pitch: number;
  dist: number;
  /** Screen units per metre at the target's depth. */
  zoom: number;
  cx: number;
  cy: number;
  /** Mirror the picture (right-to-left pages), keeping decals and labels readable. */
  mirror: boolean;
  /** Width of the drawing, for mirroring. */
  w: number;
};

export type Item = { d: string; c: string };

const sub = (a: V3, b: V3): M3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): M3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): M3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Light from above, the front and the left. */
const LIGHT = norm([-0.45, 0.85, 0.55]);

/** Box from its min corner and size. Faces: −x, +x, −y, +y, −z, +z. */
export function box(part: string, tone: Tone, p: V3, s: V3, decals?: Decal[]): Solid {
  const v: V3[] = [];
  for (let i = 0; i < 8; i++) v.push([p[0] + (i & 1 ? s[0] : 0), p[1] + (i & 2 ? s[1] : 0), p[2] + (i & 4 ? s[2] : 0)]);
  return {
    part,
    tone,
    v,
    f: [
      [0, 4, 6, 2],
      [1, 3, 7, 5],
      [0, 1, 5, 4],
      [2, 6, 7, 3],
      [0, 2, 3, 1],
      [4, 5, 7, 6],
    ],
    uv: [
      [0, 4, 2],
      [5, 1, 7],
      [0, 1, 4],
      [6, 7, 2],
      [1, 0, 3],
      [4, 5, 6],
    ],
    decals,
  };
}

/** Round body along x (alternator, exhaust silencer): an n-sided prism. */
export function drum(part: string, tone: Tone, x0: number, x1: number, cy: number, cz: number, r: number, n = 12): Solid {
  const v: V3[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    v.push([x0, cy + r * Math.cos(a), cz + r * Math.sin(a)]);
  }
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    v.push([x1, cy + r * Math.cos(a), cz + r * Math.sin(a)]);
  }
  const f: number[][] = [];
  for (let i = 0; i < n; i++) f.push([i, (i + 1) % n, n + ((i + 1) % n), n + i]);
  f.push([...Array(n).keys()].reverse());
  f.push([...Array(n).keys()].map((i) => n + i));
  return { part, tone, v, f };
}

/** Upright round body (exhaust stack): an n-sided prism along y. */
export function post(part: string, tone: Tone, cx: number, cz: number, y0: number, y1: number, r: number, n = 10): Solid {
  const v: V3[] = [];
  for (const y of [y0, y1])
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      v.push([cx + r * Math.cos(a), y, cz - r * Math.sin(a)]);
    }
  const f: number[][] = [];
  for (let i = 0; i < n; i++) f.push([i, (i + 1) % n, n + ((i + 1) % n), n + i]);
  f.push([...Array(n).keys()].reverse());
  f.push([...Array(n).keys()].map((i) => n + i));
  return { part, tone, v, f };
}

function rotate(p: V3, r: NonNullable<Pose["rot"]>): M3 {
  const a = (r.deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const d = sub(p, r.pivot);
  let q: M3;
  if (r.axis === 0) q = [d[0], d[1] * c - d[2] * s, d[1] * s + d[2] * c];
  else if (r.axis === 1) q = [d[0] * c + d[2] * s, d[1], -d[0] * s + d[2] * c];
  else q = [d[0] * c - d[1] * s, d[0] * s + d[1] * c, d[2]];
  return [q[0] + r.pivot[0], q[1] + r.pivot[1], q[2] + r.pivot[2]];
}

/** The camera, ready to project world points. */
export function camera(c: Cam) {
  const yaw = (c.yaw * Math.PI) / 180;
  const pitch = (c.pitch * Math.PI) / 180;
  const eye: M3 = [
    c.t[0] + c.dist * Math.cos(pitch) * Math.sin(yaw),
    c.t[1] + c.dist * Math.sin(pitch),
    c.t[2] + c.dist * Math.cos(pitch) * Math.cos(yaw),
  ];
  const fwd = norm(sub(c.t, eye));
  const right = norm(cross(fwd, [0, 1, 0]));
  const up = cross(right, fwd);
  const fpx = c.zoom * c.dist;
  const NEAR = 0.25;
  /** Screen point and depth, or null behind the camera. */
  const project = (p: V3): [number, number, number] | null => {
    const d = sub(p, eye);
    const z = dot(d, fwd);
    if (z < NEAR) return null;
    let x = c.cx + (fpx * dot(d, right)) / z;
    if (c.mirror) x = c.w - x;
    return [x, c.cy - (fpx * dot(d, up)) / z, z];
  };
  const depth = (p: V3) => dot(sub(p, eye), fwd);
  return { eye, project, depth };
}

export type Cable = { pts: V3[]; len: number; acc: number[] };

export function cable(pts: V3[]): Cable {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(...sub(pts[i], pts[i - 1])));
  return { pts, len: acc[acc.length - 1], acc };
}

/** The part of a cable between two distances along it. */
export function slice(c: Cable, a: number, b: number): V3[] {
  a = Math.max(0, a);
  b = Math.min(c.len, b);
  if (b <= a) return [];
  const at = (s: number): V3 => {
    let i = 1;
    while (i < c.acc.length - 1 && c.acc[i] < s) i++;
    const k = (s - c.acc[i - 1]) / (c.acc[i] - c.acc[i - 1] || 1);
    const p = c.pts[i - 1];
    const q = c.pts[i];
    return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
  };
  const out: V3[] = [at(a)];
  for (let i = 1; i < c.pts.length - 1; i++) if (c.acc[i] > a && c.acc[i] < b) out.push(c.pts[i]);
  out.push(at(b));
  return out;
}

export type Frame = {
  items: Item[];
  /** Affine transform for the logo decal, if its face shows. */
  logo: string | null;
  /** Screen points of labelled spots (dimension values), or null when hidden. */
  marks: ([number, number] | null)[];
};

export type Scene = {
  solids: Solid[];
  /** Lines in world space: [class, points]. Drawn under the solids (grid) or over them (fx). */
  under: [string, V3[]][];
  over: [string, V3[]][];
  /** The face (solid index, face index, uv rectangle) that carries the logo. */
  logo?: { solid: number; face: number; u0: number; v0: number; u1: number; v1: number };
  marks?: V3[];
};

/** Projects, culls, shades and sorts one frame. */
export function render(scene: Scene, poses: Record<string, Pose>, cam: Cam): Frame {
  const { eye, project, depth } = camera(cam);
  const items: Item[] = [];
  const path = (pts: V3[], closed: boolean) => {
    let d = "";
    for (const p of pts) {
      const s = project(p);
      if (!s) return "";
      d += `${d ? "L" : "M"}${r1(s[0])} ${r1(s[1])}`;
    }
    return d && closed ? `${d}Z` : d;
  };
  for (const [c, pts] of scene.under) {
    const d = path(pts, false);
    if (d) items.push({ d, c });
  }

  type Placed = { s: Solid; w: M3[]; z: number; pose: Pose; i: number };
  const placed: Placed[] = [];
  scene.solids.forEach((s, i) => {
    const pose = poses[s.part] ?? {};
    if (pose.hide) return;
    const w = s.v.map((p) => {
      const q = pose.rot ? rotate(p, pose.rot) : ([p[0], p[1], p[2]] as M3);
      return pose.t ? ([q[0] + pose.t[0], q[1] + pose.t[1], q[2] + pose.t[2]] as M3) : q;
    });
    const c = w.reduce<M3>((a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]], [0, 0, 0]);
    placed.push({ s, w, z: depth([c[0] / w.length, c[1] / w.length, c[2] / w.length]), pose, i });
  });
  placed.sort((a, b) => b.z - a.z);

  let logo: string | null = null;
  for (const { s, w, pose, i } of placed) {
    const fx = `${pose.ghost ? " gh" : ""}${pose.hot ? " hot" : ""}`;
    s.f.forEach((face, fi) => {
      const pts = face.map((k) => w[k]);
      // Newell normal: robust for any planar polygon.
      const n: M3 = [0, 0, 0];
      for (let k = 0; k < pts.length; k++) {
        const a = pts[k];
        const b = pts[(k + 1) % pts.length];
        n[0] += (a[1] - b[1]) * (a[2] + b[2]);
        n[1] += (a[2] - b[2]) * (a[0] + b[0]);
        n[2] += (a[0] - b[0]) * (a[1] + b[1]);
      }
      const nn = norm(n);
      if (dot(nn, sub(eye, pts[0])) <= 0) return;
      const d = path(pts, true);
      if (!d) return;
      const shade = Math.max(0, Math.min(4, Math.round(((dot(nn, LIGHT) + 1) / 2) * 4)));
      items.push({ d, c: `${s.tone}${4 - shade}${fx}` });
      const uv = s.uv?.[fi];
      if (!uv) return;
      const o = w[uv[0]];
      const eu = sub(w[uv[1]], o);
      const ev = sub(w[uv[2]], o);
      const at = (u: number, v: number): V3 => [o[0] + eu[0] * u + ev[0] * v, o[1] + eu[1] * u + ev[1] * v, o[2] + eu[2] * u + ev[2] * v];
      for (const dc of s.decals ?? []) {
        if (dc.face !== fi) continue;
        const dd = path(dc.pts.map(([u, v]) => at(u, v)), !!dc.closed);
        if (dd) items.push({ d: dd, c: `${dc.cls}${fx}` });
      }
      const L = scene.logo;
      if (L && L.solid === i && L.face === fi && !pose.ghost) {
        const p0 = project(at(L.u0, L.v1));
        const pu = project(at(L.u1, L.v1));
        const pv = project(at(L.u0, L.v0));
        if (p0 && pu && pv) {
          // The image's own x axis must run left to right on screen, or the logo would read mirrored.
          const [a, b] = pu[0] >= p0[0] ? [p0, pu] : [pu, p0];
          const vx = pu[0] >= p0[0] ? pv : project(at(L.u1, L.v0));
          if (vx) logo = `matrix(${r1(b[0] - a[0])} ${r1(b[1] - a[1])} ${r1(vx[0] - a[0])} ${r1(vx[1] - a[1])} ${r1(a[0])} ${r1(a[1])})`;
        }
      }
    });
  }

  for (const [c, pts] of scene.over) {
    const d = path(pts, false);
    if (d) items.push({ d, c });
  }
  const marks = (scene.marks ?? []).map((p) => {
    const s = project(p);
    return s ? ([r1(s[0]), r1(s[1])] as [number, number]) : null;
  });
  return { items, logo, marks };
}
