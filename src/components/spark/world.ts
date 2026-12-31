/**
 * The home hero's world, in metres (y up, the fronts face +z), built in code for engine.ts. Left to right:
 * - the generating set: an ATA-C150 in its silent canopy, at the canopy size from the range data (passed in), with
 *   base tank, radiator, engine, alternator and controller inside (the canopy walls can open out, "x-ray");
 * - an ATS / AMF panel in parts (shell, mounting plate, copper busbars, breakers, the changeover lever, door);
 * - a row of three MDB sections;
 * - a five-storey building, floor by floor (the floors light up in turn).
 * Plus the floor grid, the cables (generator → panel, switchgear → building) and the canopy dimension lines.
 */
import { box, cable, drum, post, type Decal, type Solid, type V3 } from "./engine";

export type Dims = { l: number; w: number; h: number };

const rect = (u0: number, v0: number, u1: number, v1: number): [number, number][] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
];
const hline = (u0: number, u1: number, v: number): [number, number][] => [
  [u0, v],
  [u1, v],
];
const vline = (u: number, v0: number, v1: number): [number, number][] => [
  [u, v0],
  [u, v1],
];
const ring = (u: number, v: number, r: number, k = 8, ar = 1): [number, number][] =>
  [...Array(k).keys()].map((i) => [u + r * Math.cos((i / k) * Math.PI * 2), v + r * ar * Math.sin((i / k) * Math.PI * 2)]);
const louvres = (face: number, u0: number, u1: number, v0: number, v1: number, step: number): Decal[] => {
  const out: Decal[] = [];
  for (let v = v0; v <= v1 + 1e-6; v += step) out.push({ face, cls: "dl", pts: hline(u0, u1, v) });
  return out;
};

const FRONT = 5;
const RIGHT = 1;
const LEFT = 0;

export function buildWorld(d: Dims) {
  const L = d.l / 1000;
  const W = d.w / 1000;
  const H = d.h / 1000;
  const hb = 0.26; // base frame and tank
  const t = 0.04; // canopy wall
  const zf = W / 2;
  const s: Solid[] = [];
  const x = (f: number) => f * L; // positions inside the set scale with its length

  /* --- Generating set --- */
  s.push(box("base", "k", [0, 0, -zf], [L, hb, W], [{ face: FRONT, cls: "dl", pts: hline(0.02, 0.98, 0.55) }]));
  s.push(box("rad", "m", [x(0.06), hb, -0.5 * W + 0.08], [0.2, (H - hb) * 0.68, W - 0.16], [...louvres(LEFT, 0.08, 0.92, 0.1, 0.9, 0.1)]));
  s.push(box("eng", "m", [x(0.15), hb + 0.1, -0.3], [x(0.36), 0.82, 0.6]));
  s.push(box("eng", "k", [x(0.17), hb, -0.22], [x(0.28), 0.1, 0.44]));
  s.push(box("eng", "s", [x(0.16), hb + 0.92, -0.22], [x(0.33), 0.16, 0.44], [{ face: 3, cls: "dl", pts: hline(0.05, 0.95, 0.5) }]));
  s.push(box("eng", "k", [x(0.42), hb + 0.66, 0.3], [x(0.07), 0.3, 0.2]));
  s.push(drum("eng", "m", x(0.51), x(0.56), 0.78, 0, 0.42));
  s.push(drum("alt", "m", x(0.56), x(0.78), 0.76, 0, 0.36));
  s.push(box("alt", "s", [x(0.62), 1.1, -0.18], [x(0.11), 0.22, 0.36]));
  s.push(box("ctl", "s", [x(0.82), 0.86, 0.06], [x(0.09), 0.44, 0.3], [{ face: FRONT, cls: "scr", pts: rect(0.18, 0.55, 0.82, 0.85), closed: true }]));

  // Canopy: four walls and a roof, so it can open out around the set.
  const wallH = H - hb - t;
  const front = s.length;
  s.push(
    box("cw-f", "s", [0, hb, zf - t], [L, wallH, t], [
      { face: FRONT, cls: "dl", pts: vline(0.36, 0.05, 0.95) },
      { face: FRONT, cls: "dl", pts: vline(0.64, 0.05, 0.95) },
      { face: FRONT, cls: "dl", pts: hline(0.39, 0.42, 0.5) },
      { face: FRONT, cls: "dl", pts: hline(0.67, 0.7, 0.5) },
      ...louvres(FRONT, 0.84, 0.96, 0.14, 0.86, 0.06),
    ]),
  );
  s.push(box("cw-b", "s", [0, hb, -zf], [L, wallH, t]));
  s.push(box("cw-l", "s", [0, hb, -zf + t], [t, wallH, W - 2 * t], louvres(LEFT, 0.12, 0.88, 0.16, 0.84, 0.06)));
  s.push(box("cw-r", "s", [L - t, hb, -zf + t], [t, wallH, W - 2 * t], louvres(RIGHT, 0.12, 0.88, 0.16, 0.84, 0.06)));
  s.push(box("roof", "s", [0, H - t, -zf], [L, t, W], [{ face: 3, cls: "dl", pts: hline(0.04, 0.96, 0.5) }]));
  s.push(post("roof", "k", x(0.4), -0.25 * W, H, H + 0.36, 0.08));

  /* --- ATS / AMF panel --- */
  const P = L + 2.6;
  const pw = 1;
  const ph = 2.05;
  s.push(box("sh", "k", [P, 0, -0.3], [pw, 0.1, 0.6]));
  s.push(box("sh", "s", [P, 0.1, -0.3], [pw, ph - 0.1, 0.03]));
  s.push(box("sh", "s", [P, 0.1, -0.27], [0.03, ph - 0.1, 0.57]));
  s.push(box("sh", "s", [P + pw - 0.03, 0.1, -0.27], [0.03, ph - 0.1, 0.57]));
  s.push(box("sh", "s", [P + 0.03, ph - 0.03, -0.27], [pw - 0.06, 0.03, 0.57]));
  s.push(
    box("plate", "s", [P + 0.07, 0.16, -0.26], [pw - 0.14, 1.8, 0.02], [
      { face: FRONT, cls: "dl", pts: hline(0.04, 0.96, 0.17) },
      { face: FRONT, cls: "dl", pts: hline(0.04, 0.96, 0.33) },
    ]),
  );
  for (let i = 0; i < 4; i++) s.push(box("bus", "c", [P + 0.1, 1.6 + i * 0.075, -0.2], [pw - 0.2, 0.035, 0.014]));
  for (let i = 0; i < 3; i++) s.push(box("bus", "c", [P + 0.24 + i * 0.26, 1.42, -0.19], [0.03, 0.2, 0.012]));
  const brk: Decal[] = [
    { face: FRONT, cls: "dl", pts: rect(0.2, 0.55, 0.8, 0.85), closed: true },
    { face: FRONT, cls: "dl", pts: rect(0.42, 0.18, 0.58, 0.42), closed: true },
  ];
  s.push(box("brk", "k", [P + 0.1, 0.95, -0.24], [0.3, 0.44, 0.17], brk));
  s.push(box("brk", "k", [P + pw - 0.4, 0.95, -0.24], [0.3, 0.44, 0.17], brk));
  for (let i = 0; i < 6; i++)
    s.push(box("brk", "s", [P + 0.14 + i * 0.12, 0.44, -0.24], [0.1, 0.22, 0.12], [{ face: FRONT, cls: "dl", pts: rect(0.3, 0.42, 0.7, 0.62), closed: true }]));
  s.push(box("lever", "k", [P + pw / 2 - 0.035, 1.1, -0.1], [0.07, 0.26, 0.05]));
  const door = s.length;
  s.push(
    box("door", "s", [P, 0.1, 0.3], [pw, ph - 0.12, 0.03], [
      { face: FRONT, cls: "scr", pts: rect(0.3, 0.7, 0.7, 0.82), closed: true },
      { face: FRONT, cls: "dl", pts: ring(0.25, 0.58, 0.07, 10, 0.5), closed: true },
      { face: FRONT, cls: "dl", pts: ring(0.5, 0.58, 0.07, 10, 0.5), closed: true },
      { face: FRONT, cls: "dl", pts: ring(0.75, 0.58, 0.07, 10, 0.5), closed: true },
      { face: FRONT, cls: "lamp", pts: rect(0.3, 0.47, 0.36, 0.5), closed: true },
      { face: FRONT, cls: "lamp", pts: rect(0.47, 0.47, 0.53, 0.5), closed: true },
      { face: FRONT, cls: "lamp", pts: rect(0.64, 0.47, 0.7, 0.5), closed: true },
      { face: FRONT, cls: "dl", pts: vline(0.9, 0.42, 0.56) },
      ...louvres(FRONT, 0.2, 0.8, 0.05, 0.15, 0.025),
    ]),
  );

  /* --- MDB row --- */
  const M = P + pw + 0.03;
  const mw = 0.85;
  for (let i = 0; i < 3; i++)
    s.push(
      box("mdb", "s", [M + i * (mw + 0.01), 0, -0.3], [mw, 2.2, 0.6], [
        { face: FRONT, cls: "dl", pts: rect(0.06, 0.05, 0.94, 0.97), closed: true },
        { face: FRONT, cls: "scr", pts: rect(0.3, 0.8, 0.7, 0.88), closed: true },
        { face: FRONT, cls: "bar", pts: hline(0.14, 0.86, 0.68) },
        { face: FRONT, cls: "bar", pts: hline(0.14, 0.86, 0.64) },
        { face: FRONT, cls: "dl", pts: vline(0.88, 0.44, 0.56) },
        ...louvres(FRONT, 0.25, 0.75, 0.1, 0.2, 0.025),
      ]),
    );
  const Mend = M + 3 * (mw + 0.01);

  /* --- Building --- */
  const B = Mend + 3.2;
  const bw = 5.2;
  const bd = 5.1;
  const fh = 1.45;
  const wins = (face: number, n: number): Decal[] =>
    [...Array(n).keys()].map((c) => ({ face, cls: "win", pts: rect(0.06 + (c * 0.88) / n, 0.26, 0.06 + ((c + 0.68) * 0.88) / n, 0.78), closed: true }));
  for (let k = 0; k < 5; k++) s.push(box(`f${k}`, "b", [B, k * fh, -bd + 0.5], [bw, fh, bd], [...wins(FRONT, 6), ...wins(RIGHT, 5)]));

  /* --- Lines --- */
  const grid: V3[][] = [];
  const gx0 = -2;
  const gx1 = B + bw + 2;
  for (let z = -6; z <= 4; z++) grid.push([[gx0, 0, z], [gx1, 0, z]]);
  for (let gx = Math.ceil(gx0); gx <= gx1; gx++) grid.push([[gx, 0, -6], [gx, 0, 4]]);

  const genToPanel = cable([
    [L, 0.42, 0.3],
    [L + 0.4, 0.42, 0.3],
    [L + 0.4, 0.02, 0.3],
    [L + 0.4, 0.02, 0.5],
    [P + 0.5, 0.02, 0.5],
    [P + 0.5, 0.02, 0.2],
    [P + 0.5, 0.12, 0.2],
  ]);
  const toBuilding = cable([
    [Mend, 0.32, 0],
    [Mend + 0.4, 0.32, 0],
    [Mend + 0.4, 0.02, 0],
    [B - 0.02, 0.02, 0],
    [B - 0.02, 0.9, 0],
  ]);

  // Canopy dimensions: length along the front, width along the right end, height at the front corner.
  const o = 0.5;
  const tick = 0.12;
  const dims: V3[][] = [
    [[0, 0, zf + o], [L, 0, zf + o]],
    [[0, 0, zf + o - tick], [0, 0, zf + o + tick]],
    [[L, 0, zf + o - tick], [L, 0, zf + o + tick]],
    [[L + o, 0, -zf], [L + o, 0, zf]],
    [[L + o - tick, 0, -zf], [L + o + tick, 0, -zf]],
    [[L + o - tick, 0, zf], [L + o + tick, 0, zf]],
    [[L + o, 0, zf + o], [L + o, H, zf + o]],
    [[L + o - tick, H, zf + o], [L + o + tick, H, zf + o]],
  ];
  const marks: V3[] = [
    [L / 2, 0, zf + o + 0.34],
    [L + o + 0.3, 0, -0.1],
    [L + o + 0.22, H * 0.55, zf + o + 0.1],
  ];

  return {
    solids: s,
    grid,
    dims,
    marks,
    cables: { genToPanel, toBuilding },
    logo: { solid: front, face: FRONT, u0: 0.07, v0: 0.5, u1: 0.29, v1: 0.8 },
    at: { L, W, H, P, pw, M, Mend, B, bw, bd, door },
  };
}

export type World = ReturnType<typeof buildWorld>;
