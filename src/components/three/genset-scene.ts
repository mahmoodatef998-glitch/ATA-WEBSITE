/**
 * Parametric 3D generating set (Three.js, owner-approved). Built in code from a model's enclosed L × W × H (mm)
 * and engine layout, so each ATA model gets its own proportions without a 3D file per model.
 *
 * Pure Three.js, no React and no DOM text: the hero island lazy-imports this after first paint, drives
 * `setProgress(0..1)` from a GSAP ScrollTrigger (0 = exploded parts, 1 = assembled set with dimension lines) and
 * places its own captions from the screen anchors passed to `onLayout`.
 */
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  DirectionalLight,
  EdgesGeometry,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  Material,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  ShadowMaterial,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  TextureLoader,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type GensetShape = {
  code: string;
  /** enclosed (canopy) outer size, mm */
  l: number;
  w: number;
  h: number;
  cylinders: number | null;
  layout: "inline" | "V" | null;
};

import type { StageKey } from "./stages";
export { STAGES, type StageKey } from "./stages";

export type Anchor = { key: string; x: number; y: number; t: number };

export type SceneOptions = {
  canvas: HTMLCanvasElement;
  shape: GensetShape;
  /** URL of the ATA wordmark decal (transparent PNG/WebP) */
  logoUrl: string;
  /** horizontal shift of the model in the frame, fraction of width (+ = right, for LTR copy on the left) */
  shift?: number;
  /** screen anchors (CSS px in the canvas box) for captions, called after every rendered frame */
  onLayout?: (anchors: Anchor[]) => void;
  /** called once the decal has loaded (or failed) and the full model has been drawn */
  onReady?: () => void;
  maxPixelRatio?: number;
};

/** Height (m) of the label over the 1.75 m scale figure. */
const PERSON_LABEL_Y = 1.95;

const C = {
  canopy: 0xeef1f5,
  navy: 0x0f2c57,
  navyDeep: 0x0a1f3e,
  yellow: 0xf5d40f,
  paint: 0x363c45,
  paintLight: 0x4b535f,
  steel: 0xc6ccd3,
  darkSteel: 0x6c747e,
  heat: 0x6e5a4d,
  rubber: 0x15181c,
  alt: 0x2d3746,
  // Blueprint lines (dimensions, outline, scale figure, floor grid): the brand mid-blue reads on the light board and
  // on the navy one (dark mode) alike.
  line: 0x3b8fe0,
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const local = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);

type Part = {
  key: StageKey;
  obj: Object3D;
  home: Vector3;
  off: Vector3;
  a: number;
  b: number;
  /** materials that start see-through so a near panel never hides the parts behind it */
  ghost?: Material[];
  ghostMeshes?: Mesh[];
  anchor?: Vector3;
};

type Mats = ReturnType<typeof makeMats>;

function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  if (g) draw(g);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

function makeMats() {
  const std = (color: number, roughness: number, metalness: number) =>
    new MeshStandardMaterial({ color, roughness, metalness });
  const fins = canvasTexture(64, 64, (g) => {
    g.fillStyle = "#1a1e23";
    g.fillRect(0, 0, 64, 64);
    g.fillStyle = "#3b434d";
    for (let x = 0; x < 64; x += 4) g.fillRect(x, 0, 1, 64);
    g.fillStyle = "#262b31";
    for (let y = 0; y < 64; y += 16) g.fillRect(0, y, 64, 2);
  });
  fins.wrapS = fins.wrapT = RepeatWrapping;
  const screen = canvasTexture(256, 160, (g) => {
    g.fillStyle = "#03101d";
    g.fillRect(0, 0, 256, 160);
    g.strokeStyle = "#5ec8ff";
    g.lineWidth = 3;
    g.strokeRect(10, 10, 236, 140);
    g.fillStyle = "#5ec8ff";
    [70, 104, 52].forEach((w, i) => g.fillRect(28, 36 + i * 30, w, 10));
    g.globalAlpha = 0.55;
    [120, 90, 140].forEach((w, i) => g.fillRect(110, 36 + i * 30, w - 30, 10));
  });
  return {
    canopy: new MeshPhysicalMaterial({ color: C.canopy, roughness: 0.4, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.35 }),
    navy: std(C.navy, 0.48, 0.35),
    navyDeep: std(C.navyDeep, 0.55, 0.3),
    yellow: std(C.yellow, 0.38, 0.05),
    paint: std(C.paint, 0.46, 0.45),
    paintLight: std(C.paintLight, 0.42, 0.5),
    steel: std(C.steel, 0.26, 0.92),
    darkSteel: std(C.darkSteel, 0.34, 0.85),
    heat: std(C.heat, 0.6, 0.7),
    rubber: std(C.rubber, 0.85, 0),
    alt: std(C.alt, 0.44, 0.5),
    core: new MeshStandardMaterial({ map: fins, roughness: 0.7, metalness: 0.5 }),
    glass: new MeshPhysicalMaterial({ color: 0x0a1424, roughness: 0.06, metalness: 0.1, clearcoat: 1 }),
    screen: new MeshStandardMaterial({ map: screen, emissiveMap: screen, emissive: 0xffffff, emissiveIntensity: 0.9 }),
    gap: std(0x1b2129, 0.8, 0.1),
    fins,
    screenTex: screen,
  };
}

function shadowed<T extends Object3D>(o: T): T {
  o.traverse((c) => {
    if ((c as Mesh).isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
  return o;
}

function box(w: number, h: number, d: number, m: Material, r = 0) {
  const rr = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
  const g = rr > 0.002 ? new RoundedBoxGeometry(w, h, d, 2, rr) : new BoxGeometry(w, h, d);
  return shadowed(new Mesh(g, m));
}

/** cylinder along the given axis */
function cyl(r: number, len: number, m: Material, axis: "x" | "y" | "z" = "y", seg = 32, r2 = r) {
  const mesh = shadowed(new Mesh(new CylinderGeometry(r2, r, len, seg), m));
  if (axis === "x") mesh.rotation.z = Math.PI / 2;
  if (axis === "z") mesh.rotation.x = Math.PI / 2;
  return mesh;
}

function at<T extends Object3D>(o: T, x: number, y: number, z: number): T {
  o.position.set(x, y, z);
  return o;
}

function tube(points: Vector3[], r: number, m: Material) {
  return shadowed(new Mesh(new TubeGeometry(new CatmullRomCurve3(points), 32, r, 12, false), m));
}

/**
 * A canopy wall in its local XY plane: origin at its bottom centre, skin at z ∈ [-t, 0], details on +z (outside).
 */
function wall(width: number, height: number, t: number, M: Mats, skin: Material) {
  const g = new Group();
  g.add(at(box(width, height, t, skin, 0.004), 0, height / 2, -t / 2));
  g.add(at(box(width, 0.034, 0.006, M.yellow), 0, 0.055, 0.002));
  return g;
}

function louvres(width: number, height: number, M: Mats, skin: Material) {
  const g = new Group();
  const n = Math.max(5, Math.round(height / 0.075));
  const pitch = height / n;
  for (let i = 0; i < n; i++) {
    const s = box(width - 0.04, pitch * 0.9, 0.012, skin);
    s.rotation.x = -0.65;
    g.add(at(s, 0, pitch * (i + 0.5), 0.02));
  }
  g.add(at(box(width, height, 0.01, M.gap), 0, height / 2, 0.004));
  const f = 0.03;
  g.add(at(box(width + f, f, 0.04, skin, 0.006), 0, 0, 0.02));
  g.add(at(box(width + f, f, 0.04, skin, 0.006), 0, height, 0.02));
  g.add(at(box(f, height, 0.04, skin, 0.006), -width / 2, height / 2, 0.02));
  g.add(at(box(f, height, 0.04, skin, 0.006), width / 2, height / 2, 0.02));
  return g;
}

function door(w: number, h: number, M: Mats, skin: Material, hingeLeft: boolean) {
  const g = new Group();
  g.add(at(box(w + 0.014, h + 0.014, 0.004, M.gap), 0, h / 2, 0.001));
  g.add(at(box(w, h, 0.012, skin, 0.006), 0, h / 2, 0.007));
  const hx = hingeLeft ? -w / 2 - 0.004 : w / 2 + 0.004;
  [0.14, 0.86].forEach((f) => g.add(at(cyl(0.011, 0.07, M.steel, "y", 12), hx, h * f, 0.016)));
  const handle = new Group();
  handle.add(at(box(0.05, 0.1, 0.008, M.darkSteel, 0.004), 0, 0, 0));
  handle.add(at(box(0.02, 0.05, 0.016, M.steel, 0.004), 0, 0, 0.008));
  g.add(at(handle, hingeLeft ? w / 2 - 0.06 : -w / 2 + 0.06, h * 0.48, 0.016));
  return g;
}

type Built = {
  root: Group;
  /** materials created for this build (disposed on rebuild) */
  owned: Material[];
  parts: Part[];
  dims: Group;
  dimMats: LineBasicMaterial[];
  outline: LineSegments;
  person: Group;
  labels: { key: string; p: Vector3 }[];
  size: { L: number; W: number; H: number };
};

function build(shape: GensetShape, M: Mats, logo: Texture | null, plate: Texture): Built {
  const L = shape.l / 1000;
  const W = shape.w / 1000;
  const H = shape.h / 1000;
  const root = new Group();
  const parts: Part[] = [];
  const owned: Material[] = [];
  /** give a subtree its own material copies so it can fade without touching the shared ones */
  const ghostify = (o: Object3D) => {
    const map = new Map<Material, Material>();
    const meshes: Mesh[] = [];
    o.traverse((c) => {
      const mesh = c as Mesh;
      if (!mesh.isMesh) return;
      const m = mesh.material as Material;
      let g = map.get(m);
      if (!g) {
        g = m.clone();
        g.userData.alphaMap = m.transparent;
        map.set(m, g);
        owned.push(g);
      }
      mesh.material = g;
      meshes.push(mesh);
    });
    return { ghost: [...map.values()], ghostMeshes: meshes };
  };
  const add = (key: StageKey, obj: Object3D, off: Vector3, a: number, b: number, extra: Partial<Part> = {}) => {
    root.add(obj);
    parts.push({ key, obj, home: obj.position.clone(), off, a, b, ...extra });
  };

  const t = clamp(W * 0.022, 0.025, 0.05);
  const hb = clamp(H * 0.1, 0.16, 0.42);
  const tr = clamp(H * 0.02, 0.035, 0.07);
  const ph = H - hb - tr;
  const cylN = clamp(shape.cylinders ?? 6, 3, 20);
  const isV = shape.layout === "V";

  // ── base frame + fuel tank ──
  const base = new Group();
  const rw = clamp(W * 0.09, 0.08, 0.22);
  [-1, 1].forEach((s) => {
    base.add(at(box(L, hb, rw, M.navy, 0.01), 0, hb / 2, s * (W / 2 - rw / 2)));
    [-0.2, 0.2].forEach((fx) =>
      base.add(at(box(Math.min(0.32, L * 0.08), hb * 0.48, 0.006, M.rubber), fx * L, hb * 0.45, s * (W / 2 + 0.002))),
    );
  });
  base.add(at(box(L * 0.88, hb * 0.86, W - 2 * rw - 0.02, M.navyDeep, 0.02), 0, hb * 0.45, 0));
  base.add(at(cyl(0.05, 0.05, M.steel), -L * 0.36, hb + 0.02, W * 0.18));
  [-0.24, 0.08, 0.3].forEach((fx) => base.add(at(box(0.09, 0.05, W - 0.04, M.navy, 0.008), fx * L, hb + 0.025, 0)));
  add("base", base, new Vector3(0, H * 0.1, 0), 0.02, 0.15, { anchor: new Vector3(L * 0.25, hb, W / 2) });

  // ── engine ──
  const le = L * 0.35;
  const he = clamp((H - hb) * 0.5, 0.45, 2.4);
  const we = clamp(W * (isV ? 0.6 : 0.48), 0.35, 1.9);
  const ra = Math.min(W * 0.27, he * 0.36);
  const axisY = hb + 0.09 + ra;
  const xa = -L / 2 + L * 0.27;
  const la = L * 0.17;
  const xe0 = xa + la / 2 + 0.03;
  const xe = xe0 + le / 2;
  const engineBottom = Math.max(hb + 0.08, axisY - he * 0.36);
  const eng = new Group();
  const blockH = he * 0.52;
  eng.add(at(box(le * 0.82, he * 0.14, we * 0.66, M.paint, 0.02), 0, he * 0.07, 0));
  eng.add(at(box(le, blockH, we, M.paint, 0.035), 0, he * 0.14 + blockH / 2, 0));
  const headY = he * 0.14 + blockH;
  const heads = isV ? [-1, 1] : [0];
  heads.forEach((s) => {
    const hg = new Group();
    const hw = isV ? we * 0.42 : we * 0.72;
    hg.add(at(box(le * 0.96, he * 0.16, hw, M.paintLight, 0.02), 0, he * 0.08, 0));
    hg.add(at(box(le * 0.9, he * 0.1, hw * 0.7, M.steel, 0.03), 0, he * 0.21, 0));
    const per = isV ? Math.ceil(cylN / 2) : cylN;
    for (let i = 0; i < per; i++) {
      const x = -le * 0.4 + (le * 0.8 * (i + 0.5)) / per;
      hg.add(at(cyl(0.018, he * 0.06, M.darkSteel, "y", 12), x, he * 0.28, 0));
    }
    if (isV) {
      hg.rotation.x = s * 0.42;
      hg.position.set(0, headY - 0.02, s * we * 0.2);
    } else hg.position.set(0, headY, 0);
    eng.add(hg);
  });
  // flywheel housing towards the alternator
  eng.add(at(cyl(Math.min(we * 0.56, ra * 1.02), 0.12, M.paint, "x", 40), -le / 2 - 0.05, axisY - engineBottom, 0));
  // exhaust manifold + turbo on the far (-z) side
  const exZ = -we / 2 - 0.05;
  const exY = he * 0.6;
  const ports = Math.min(cylN, 8);
  eng.add(at(cyl(0.045, le * 0.8, M.heat, "x", 16), 0, exY, exZ));
  for (let i = 0; i < ports; i++) {
    eng.add(at(cyl(0.03, 0.07, M.heat, "z", 12), -le * 0.38 + (le * 0.76 * i) / Math.max(1, ports - 1), exY, exZ + 0.04));
  }
  const turbo = new Group();
  turbo.add(shadowed(new Mesh(new TorusGeometry(0.075, 0.045, 14, 28), M.heat)));
  turbo.add(at(cyl(0.06, 0.08, M.darkSteel, "z", 24), 0, 0, 0.05));
  eng.add(at(turbo, le * 0.36, he * 0.86, exZ + 0.02));
  // air filter on top, ducted to the turbo
  const afR = clamp(he * 0.11, 0.07, 0.25);
  eng.add(at(cyl(afR, we * 0.62, M.rubber, "z", 32), le * 0.18, he * 1.04, -we * 0.05));
  eng.add(
    tube(
      [new Vector3(le * 0.18, he * 1.0, -we * 0.32), new Vector3(le * 0.3, he * 0.98, exZ + 0.02), new Vector3(le * 0.36, he * 0.9, exZ + 0.02)],
      0.035,
      M.rubber,
    ),
  );
  // oil filter, starter, front pulley
  eng.add(at(cyl(0.05, 0.14, M.paintLight, "y", 20), -le * 0.12, he * 0.36, we / 2 + 0.06));
  eng.add(at(cyl(0.05, 0.22, M.darkSteel, "x", 20), -le * 0.36, he * 0.22, -we / 2 - 0.04));
  eng.add(at(cyl(0.09, 0.06, M.darkSteel, "x", 28), le / 2 + 0.04, he * 0.32, 0));
  const mountH = Math.max(0.03, engineBottom - hb - 0.05);
  [-0.35, 0.35].forEach((fx) =>
    [-1, 1].forEach((s) => eng.add(at(cyl(0.035, mountH, M.rubber, "y", 12), fx * le, -mountH / 2, s * we * 0.42))),
  );
  eng.position.set(xe, engineBottom, 0);
  add("engine", eng, new Vector3(0, H * 0.55, 0), 0.13, 0.29, { anchor: new Vector3(0, he * 1.1, 0) });

  // ── alternator ──
  const alt = new Group();
  alt.add(cyl(ra, la, M.alt, "x", 48));
  for (let i = 0; i < 4; i++) alt.add(at(cyl(ra * 1.025, 0.02, M.paintLight, "x", 48), -la * 0.36 + (la * 0.72 * i) / 3, 0, 0));
  alt.add(at(cyl(ra * 0.9, 0.08, M.alt, "x", 48), -la / 2 - 0.04, 0, 0));
  alt.add(at(cyl(ra * 0.7, 0.02, M.gap, "x", 40), -la / 2 - 0.085, 0, 0));
  for (let i = 0; i < 3; i++) {
    const ring = shadowed(new Mesh(new TorusGeometry(ra * (0.25 + i * 0.18), 0.008, 8, 48), M.darkSteel));
    ring.rotation.y = Math.PI / 2;
    alt.add(at(ring, -la / 2 - 0.096, 0, 0));
  }
  alt.add(at(cyl(ra * 0.95, 0.1, M.alt, "x", 48, ra * 1.1), la / 2 + 0.05, 0, 0));
  alt.add(at(box(la * 0.45, ra * 0.42, ra * 0.8, M.alt, 0.015), la * 0.1, ra + ra * 0.18, 0));
  const footH = axisY - hb - ra * 0.6;
  [-1, 1].forEach((s) => alt.add(at(box(la * 0.7, footH, 0.08, M.paint, 0.01), 0, -(ra * 0.6 + footH / 2), s * ra * 0.75)));
  alt.position.set(xa, axisY, 0);
  add("alternator", alt, new Vector3(-L * 0.36, H * 0.22, 0), 0.27, 0.41, { anchor: new Vector3(0, ra * 1.4, 0) });

  // ── cooling: radiator, fan, hoses ──
  const cool = new Group();
  const hr = (H - hb - tr) * 0.78;
  const wr = (W - 2 * t) * 0.8;
  const dr = clamp(L * 0.035, 0.1, 0.32);
  const xr = L / 2 - t - L * 0.09;
  cool.add(at(box(dr * 0.6, hr * 0.86, wr * 0.86, M.core), 0, hr / 2, 0));
  const bar = clamp(wr * 0.07, 0.04, 0.12);
  cool.add(at(box(dr, bar, wr, M.rubber, 0.01), 0, hr - bar / 2, 0));
  cool.add(at(box(dr, bar, wr, M.rubber, 0.01), 0, bar / 2, 0));
  cool.add(at(box(dr, hr, bar, M.rubber, 0.01), 0, hr / 2, wr / 2 - bar / 2));
  cool.add(at(box(dr, hr, bar, M.rubber, 0.01), 0, hr / 2, -wr / 2 + bar / 2));
  cool.add(at(box(dr * 1.2, hr * 0.08, wr * 0.9, M.darkSteel, 0.02), 0, hr + hr * 0.04, 0));
  cool.add(at(cyl(0.035, 0.05, M.steel), 0, hr + hr * 0.1, wr * 0.3));
  const fanR = Math.min(hr, wr) * 0.42;
  const shroud = shadowed(new Mesh(new TorusGeometry(fanR, 0.03, 12, 56), M.rubber));
  shroud.rotation.y = Math.PI / 2;
  cool.add(at(shroud, -dr * 0.7, hr * 0.48, 0));
  const fan = new Group();
  for (let i = 0; i < 6; i++) {
    const blade = box(0.012, fanR * 0.85, fanR * 0.34, M.darkSteel, 0.005);
    blade.position.y = fanR * 0.45;
    blade.rotation.y = 0.35;
    const arm = new Group();
    arm.add(blade);
    arm.rotation.x = (i / 6) * Math.PI * 2;
    fan.add(arm);
  }
  fan.add(cyl(fanR * 0.16, 0.06, M.darkSteel, "x", 24));
  cool.add(at(fan, -dr * 0.9, hr * 0.48, 0));
  const reach = -(xr - (xe + le / 2)) + 0.05;
  cool.add(
    tube(
      [new Vector3(0, hr * 0.92, -wr * 0.25), new Vector3(-dr * 2, hr * 0.98, -wr * 0.2), new Vector3(reach, engineBottom - hb + he * 0.62, -we * 0.2)],
      0.035,
      M.rubber,
    ),
  );
  cool.add(
    tube(
      [new Vector3(0, hr * 0.12, wr * 0.25), new Vector3(-dr * 2, hr * 0.1, wr * 0.22), new Vector3(reach, engineBottom - hb + he * 0.26, we * 0.2)],
      0.035,
      M.rubber,
    ),
  );
  cool.position.set(xr, hb + 0.04, 0);
  add("cooling", cool, new Vector3(L * 0.36, H * 0.16, 0), 0.37, 0.49, { anchor: new Vector3(0, hr * 1.1, 0) });

  // ── controller + battery ──
  const ctl = new Group();
  const cw = clamp(W * 0.3, 0.32, 0.6);
  const ch = cw * 1.2;
  const ctlY = hb + (H - hb) * 0.52;
  const cpanel = new Group();
  cpanel.add(box(0.2, ch, cw, M.paintLight, 0.015));
  cpanel.add(at(box(0.006, ch * 0.36, cw * 0.62, M.screen), -0.103, ch * 0.16, 0));
  [-1, 0, 1].forEach((i) =>
    cpanel.add(at(cyl(0.016, 0.016, i === 0 ? M.yellow : M.darkSteel, "x", 16), -0.105, -ch * 0.12, i * cw * 0.18)),
  );
  ctl.add(at(cpanel, 0, ctlY - hb, 0));
  const legH = ctlY - hb - ch / 2;
  [-1, 1].forEach((s) => ctl.add(at(box(0.04, legH, 0.04, M.darkSteel), 0.04, legH / 2, s * cw * 0.38)));
  const bat = new Group();
  bat.add(at(box(0.32, 0.22, 0.18, M.rubber, 0.012), 0, 0.11, 0));
  bat.add(at(cyl(0.015, 0.04, M.steel, "y", 12), -0.1, 0.24, 0));
  bat.add(at(cyl(0.015, 0.04, M.steel, "y", 12), 0.1, 0.24, 0));
  ctl.add(at(bat, 0.38, 0, -W * 0.22));
  ctl.position.set(-L / 2 + t + 0.22, hb, W * 0.16);
  add("controller", ctl, new Vector3(-L * 0.24, H * 0.42, W * 0.35), 0.45, 0.55, {
    anchor: new Vector3(0, ctlY - hb + ch * 0.6, 0),
  });

  // ── canopy ──
  const plain = M.canopy;
  const sideLen = L - 2 * t;
  const nDoors = L < 2.6 ? 2 : L < 5 ? 3 : L < 8 ? 4 : 6;
  const span = sideLen * 0.82;
  const dw = (span - (nDoors - 1) * 0.05) / nDoors;
  const dh = ph * 0.8;
  const doorX = (i: number) => -span / 2 + dw / 2 + i * (dw + 0.05) - sideLen * 0.02;
  const makeSide = (skin: Material, withLogo: boolean) => {
    const s = wall(sideLen, ph, t, M, skin);
    for (let i = 0; i < nDoors; i++) s.add(at(door(dw, dh, M, skin, i % 2 === 0), doorX(i), ph * 0.08, 0));
    if (withLogo) {
      const x = doorX(nDoors > 2 ? Math.floor(nDoors / 2) : 0);
      const lw = Math.min(dw * 0.62, 1.1);
      if (logo) {
        const dm = new MeshStandardMaterial({ map: logo, transparent: true, roughness: 0.45, metalness: 0 });
        owned.push(dm);
        const decal = new Mesh(new PlaneGeometry(lw, lw * (566 / 1593)), dm);
        s.add(at(decal, x, ph * 0.08 + dh * 0.7, 0.015));
      }
      const pw = lw * 0.62;
      const tm = new MeshStandardMaterial({ map: plate, transparent: true, roughness: 0.5 });
      owned.push(tm);
      const tag = new Mesh(new PlaneGeometry(pw, pw * 0.22), tm);
      s.add(at(tag, x, ph * 0.08 + dh * 0.7 - lw * 0.3, 0.015));
    }
    // air outlet louvre high on the side, at the radiator end
    s.add(at(louvres(Math.min(sideLen * 0.12, 1.2), ph * 0.32, M, skin), sideLen / 2 - sideLen * 0.075, ph * 0.5, 0));
    return s;
  };
  const near = makeSide(plain, true);
  near.position.set(0, hb, W / 2);
  const far = makeSide(plain, true);
  far.rotation.y = Math.PI;
  far.position.set(0, hb, -W / 2);
  const intake = wall(W, ph, t, M, plain);
  intake.add(at(louvres(W * 0.5, ph * 0.62, M, plain), -W * 0.18, ph * 0.12, 0));
  const win = new Group();
  win.add(at(box(cw * 0.95, ch * 0.6, 0.02, M.rubber, 0.03), 0, 0, 0.002));
  win.add(at(box(cw * 0.85, ch * 0.5, 0.02, M.glass, 0.025), 0, 0, 0.008));
  intake.add(at(win, W * 0.3, ph * 0.56, 0.004));
  intake.rotation.y = -Math.PI / 2;
  intake.position.set(-L / 2, hb, 0);
  const outlet = wall(W, ph, t, M, plain);
  outlet.add(at(louvres(W * 0.82, ph * 0.72, M, plain), 0, ph * 0.12, 0));
  outlet.rotation.y = Math.PI / 2;
  outlet.position.set(L / 2, hb, 0);
  const roof = new Group();
  roof.add(at(box(L + 0.03, tr, W + 0.03, plain, 0.012), 0, tr / 2, 0));
  const eyes: [number, number][] = [
    [-0.4, -0.3],
    [-0.4, 0.3],
    [0.4, -0.3],
    [0.4, 0.3],
  ];
  eyes.forEach(([fx, fz]) => {
    roof.add(at(shadowed(new Mesh(new TorusGeometry(0.045, 0.014, 10, 24), M.steel)), fx * L, tr + 0.04, fz * W));
    roof.add(at(box(0.1, 0.02, 0.06, M.steel), fx * L, tr + 0.01, fz * W));
  });
  const stackR = clamp(W * 0.05, 0.05, 0.16);
  roof.add(at(cyl(stackR * 1.4, 0.02, M.steel, "y", 28), L * 0.22, tr + 0.01, -W * 0.1));
  roof.add(at(cyl(stackR, H * 0.14, M.steel, "y", 28), L * 0.22, tr + H * 0.07, -W * 0.1));
  const cap = cyl(stackR * 1.15, 0.02, M.steel, "y", 28);
  cap.rotation.z = 0.45;
  roof.add(at(cap, L * 0.22 + stackR * 0.3, tr + H * 0.145, -W * 0.1));
  roof.position.set(0, H - tr, 0);
  add("canopy", far, new Vector3(0, 0, -W * 1.0), 0.55, 0.65);
  add("canopy", outlet, new Vector3(L * 0.3, 0, 0), 0.59, 0.69);
  add("canopy", intake, new Vector3(-L * 0.3, 0, 0), 0.63, 0.74, ghostify(intake));
  add("canopy", near, new Vector3(0, 0, W * 1.25), 0.67, 0.8, { ...ghostify(near), anchor: new Vector3(0, ph, 0) });
  add("canopy", roof, new Vector3(0, H * 0.7, 0), 0.75, 0.86);

  // ── dimension lines (floor + far end), drawn in the last stage ──
  const dims = new Group();
  const dimMats: LineBasicMaterial[] = [];
  const off = clamp(Math.max(W, H) * 0.16, 0.25, 0.9);
  const tick = off * 0.18;
  const y0 = 0.004;
  const dim = (a: Vector3, b: Vector3, ext: Vector3) => {
    const m = new LineBasicMaterial({ color: C.line, transparent: true, opacity: 0 });
    dimMats.push(m);
    owned.push(m);
    const dir = b.clone().sub(a).normalize();
    const side = ext.clone().normalize();
    const pts: Vector3[] = [a, b];
    // extension lines from the set to just past the dimension line
    pts.push(a.clone().sub(ext), a.clone().addScaledVector(side, tick));
    pts.push(b.clone().sub(ext), b.clone().addScaledVector(side, tick));
    // arrowheads
    const heads: [Vector3, number][] = [
      [a, 1],
      [b, -1],
    ];
    heads.forEach(([p, s]) => {
      const head = p.clone().addScaledVector(dir, s * tick * 1.1);
      pts.push(p, head.clone().addScaledVector(side, tick * 0.45));
      pts.push(p, head.clone().addScaledVector(side, -tick * 0.45));
    });
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pts.flatMap((p) => [p.x, p.y, p.z]), 3));
    const seg = new LineSegments(g, m);
    seg.renderOrder = 10;
    dims.add(seg);
  };
  dim(new Vector3(-L / 2, y0, W / 2 + off), new Vector3(L / 2, y0, W / 2 + off), new Vector3(0, 0, off - 0.03));
  dim(new Vector3(-L / 2 - off, y0, W / 2), new Vector3(-L / 2 - off, y0, -W / 2), new Vector3(-(off - 0.03), 0, 0));
  dim(new Vector3(L / 2 + off, 0, W / 2), new Vector3(L / 2 + off, H, W / 2), new Vector3(off - 0.03, 0, 0));
  root.add(dims);
  // blueprint outline of the finished set, fades as the canopy closes
  const outline = new LineSegments(
    new EdgesGeometry(new BoxGeometry(L, H, W)),
    new LineBasicMaterial({ color: C.line, transparent: true, opacity: 0.32 }),
  );
  outline.position.set(0, H / 2, 0);
  owned.push(outline.material as Material);
  root.add(outline);

  // 1.75 m figure for scale
  const person = new Group();
  const pm = new MeshBasicMaterial({ color: C.line, transparent: true, opacity: 0 });
  owned.push(pm);
  person.add(at(new Mesh(new CapsuleGeometry(0.17, 1.05, 6, 16), pm), 0, 0.17 + 0.525 + 0.02, 0));
  person.add(at(new Mesh(new SphereGeometry(0.115, 20, 14), pm), 0, 1.64, 0));
  person.position.set(L / 2 + off + 0.75, 0, W / 2 + 0.25);
  root.add(person);

  const labels = [
    { key: "dim-l", p: new Vector3(0, y0, W / 2 + off + tick * 1.6) },
    { key: "dim-w", p: new Vector3(-L / 2 - off - tick * 1.6, y0, 0) },
    { key: "dim-h", p: new Vector3(L / 2 + off + tick * 1.2, H / 2, W / 2) },
    // Over the figure's head, or under its feet on sets tall enough for the height label to reach that height.
    { key: "person", p: new Vector3(person.position.x, H > 2.5 ? -0.3 : PERSON_LABEL_Y, person.position.z) },
  ];
  return { root, owned, parts, dims, dimMats, outline, person, labels, size: { L, W, H } };
}

function disposeBuilt(b: Built) {
  b.root.traverse((c) => {
    const m = c as Mesh;
    if (m.geometry) m.geometry.dispose();
  });
  b.owned.forEach((m) => m.dispose());
}

function drawPlate(tex: CanvasTexture, code: string) {
  const c = tex.image as HTMLCanvasElement;
  const g = c.getContext("2d");
  if (!g) return;
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = "#0f2c57";
  g.font = "700 76px system-ui, -apple-system, Segoe UI, Roboto, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(code, c.width / 2, c.height / 2 + 4);
  tex.needsUpdate = true;
}

export function createGensetScene(opts: SceneOptions) {
  const { canvas } = opts;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.maxPixelRatio ?? 2));

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();

  const camera = new PerspectiveCamera(30, 1, 0.05, 400);
  // The floor bounce is a pale steel blue: the board is light, so the set's underside should not go black.
  scene.add(new HemisphereLight(0xdfe9f7, 0x7d93ae, 0.7));
  const key = new DirectionalLight(0xffffff, 2.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 4;
  scene.add(key, key.target);
  const rim = new DirectionalLight(0x93c1f0, 1.3);
  scene.add(rim);

  const M = makeMats();
  const plate = canvasTexture(512, 112, () => undefined);
  drawPlate(plate, opts.shape.code);
  let logo: Texture | null = null;
  let built = build(opts.shape, M, null, plate);
  scene.add(built.root);

  const ground = new Group();
  scene.add(ground);
  const shadowPlane = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: 0.32 }));
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.receiveShadow = true;
  ground.add(shadowPlane);
  const gridTex = canvasTexture(1024, 1024, (g) => {
    const grad = g.createRadialGradient(512, 512, 40, 512, 512, 512);
    grad.addColorStop(0, "rgba(59,143,224,0.5)");
    grad.addColorStop(0.7, "rgba(59,143,224,0.12)");
    grad.addColorStop(1, "rgba(59,143,224,0)");
    g.strokeStyle = grad;
    g.lineWidth = 2;
    for (let i = 0; i <= 32; i++) {
      const v = (i / 32) * 1024;
      g.beginPath();
      g.moveTo(v, 0);
      g.lineTo(v, 1024);
      g.moveTo(0, v);
      g.lineTo(1024, v);
      g.stroke();
    }
  });
  const grid = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: gridTex, transparent: true, depthWrite: false }));
  grid.rotation.x = -Math.PI / 2;
  grid.position.y = 0.001;
  ground.add(grid);

  let progress = 0;
  let shift = opts.shift ?? 0;
  let width = 1;
  let height = 1;
  let fit = 1;
  let fitTarget = 1;
  let raf = 0;
  let pop = 1;

  const sizeGround = () => {
    const { L, W, H } = built.size;
    const S = Math.max(L, W, H) * 3.2;
    grid.scale.set(S, S, 1);
    shadowPlane.scale.set(S, S, 1);
    const ext = Math.max(L, W) * 0.9 + H;
    key.position.set(-L * 0.9, H * 3.2, W * 2.6 + L * 0.4);
    key.target.position.set(0, H * 0.3, 0);
    const sc = key.shadow.camera;
    sc.left = sc.bottom = -ext;
    sc.right = sc.top = ext;
    sc.near = 0.1;
    sc.far = H * 8 + L * 3;
    sc.updateProjectionMatrix();
    rim.position.set(L * 1.4, H * 2, -W * 3);
    // Small sets: frame the 1.75 m figure and its label too (they stand beside the set and rise above it).
    fitTarget = 0.5 * Math.hypot(Math.max(L, 2.6), W, Math.max(H, 1.95));
  };
  sizeGround();
  fit = fitTarget;

  // camera keyframes: [progress, azimuth (rad, from +z towards -x), elevation (rad), distance factor, target height / H]
  const K: [number, number, number, number, number][] = [
    [0, 0.52, 0.36, 2.45, 0.6],
    [0.3, 0.7, 0.3, 2.3, 0.58],
    [0.55, 0.84, 0.27, 2.1, 0.52],
    [0.86, 0.7, 0.22, 1.68, 0.44],
    [1, 0.62, 0.2, 1.72, 0.42],
  ];
  const camAt = (p: number) => {
    let i = 0;
    while (i < K.length - 2 && p > K[i + 1][0]) i++;
    const a = K[i];
    const b = K[i + 1];
    const f = ease(local(p, a[0], b[0]));
    const mix = (j: number) => MathUtils.lerp(a[j], b[j], f);
    return { az: mix(1), el: mix(2), d: mix(3), ty: mix(4) };
  };

  const target = new Vector3();
  // Turn by hand (genset-viewer.ts): added to the keyframed azimuth and elevation.
  let orbitAz = 0;
  let orbitEl = 0;
  const apply = () => {
    const p = progress;
    for (const part of built.parts) {
      const e = ease(local(p, part.a, part.b));
      part.obj.position.copy(part.home).addScaledVector(part.off, 1 - e);
      if (part.ghost) {
        const o = MathUtils.lerp(0.14, 1, clamp((e - 0.55) / 0.45, 0, 1));
        const solid = o > 0.999;
        part.ghost.forEach((m) => {
          m.opacity = o;
          const see = !solid || Boolean(m.userData.alphaMap);
          if (m.transparent !== see) {
            m.transparent = see;
            m.needsUpdate = true;
          }
          m.depthWrite = o > 0.6;
        });
        part.ghostMeshes?.forEach((mesh) => (mesh.castShadow = o > 0.6));
      }
    }
    const d = ease(local(p, 0.86, 0.97));
    built.dimMats.forEach((m) => (m.opacity = d * 0.95));
    (built.outline.material as LineBasicMaterial).opacity = 0.32 * (1 - ease(local(p, 0.5, 0.8)));
    built.person.children.forEach((c) => (((c as Mesh).material as MeshBasicMaterial).opacity = d * 0.22));
    built.root.scale.setScalar(pop);

    const { H } = built.size;
    const cam = camAt(p);
    const vfov = MathUtils.degToRad(camera.fov / 2);
    const hfov = Math.atan(Math.tan(vfov) * camera.aspect);
    const dist = (fit / Math.sin(Math.min(hfov * (1 - Math.abs(shift)), vfov))) * cam.d * 0.62;
    target.set(0, H * cam.ty, 0);
    const az = cam.az + orbitAz;
    const el = clamp(cam.el + orbitEl, 0.04, 1.05);
    camera.position.set(
      target.x - Math.sin(az) * Math.cos(el) * dist,
      target.y + Math.sin(el) * dist,
      target.z + Math.cos(az) * Math.cos(el) * dist,
    );
    camera.lookAt(target);
  };

  const v = new Vector3();
  const project = (w: Vector3) => {
    v.copy(w).project(camera);
    return { x: (v.x * 0.5 + 0.5) * width, y: (-v.y * 0.5 + 0.5) * height };
  };
  const layout = () => {
    if (!opts.onLayout) return;
    const out: Anchor[] = [];
    const seen = new Set<string>();
    for (const part of built.parts) {
      if (!part.anchor || seen.has(part.key)) continue;
      seen.add(part.key);
      out.push({ key: part.key, ...project(part.obj.localToWorld(part.anchor.clone())), t: ease(local(progress, part.a, part.b)) });
    }
    const d = ease(local(progress, 0.86, 0.97));
    for (const l of built.labels) out.push({ key: l.key, ...project(built.root.localToWorld(l.p.clone())), t: d });
    opts.onLayout(out);
  };

  const render = () => {
    raf = 0;
    const animating = Math.abs(fit - fitTarget) > 0.002 || pop < 0.999;
    if (animating) {
      fit += (fitTarget - fit) * 0.12;
      pop += (1 - pop) * 0.14;
    } else {
      fit = fitTarget;
      pop = 1;
    }
    apply();
    renderer.render(scene, camera);
    layout();
    if (animating) request();
  };
  const request = () => {
    if (!raf) raf = requestAnimationFrame(render);
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    width = Math.max(1, r.width);
    height = Math.max(1, r.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.setViewOffset(width, height, -shift * width, 0, width, height);
    camera.updateProjectionMatrix();
    request();
  };
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  ro?.observe(canvas);
  resize();

  function rebuild(shape: GensetShape, animate: boolean) {
    scene.remove(built.root);
    disposeBuilt(built);
    drawPlate(plate, shape.code);
    built = build(shape, M, logo, plate);
    scene.add(built.root);
    sizeGround();
    if (animate) pop = 0.9;
    else fit = fitTarget;
    request();
  }

  let disposed = false;
  const ready = () => {
    if (disposed) return;
    if (raf) cancelAnimationFrame(raf);
    render();
    opts.onReady?.();
  };
  new TextureLoader().load(
    opts.logoUrl,
    (tex) => {
      if (disposed) return void tex.dispose();
      tex.colorSpace = SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      logo = tex;
      rebuild(opts.shape, false);
      ready();
    },
    undefined,
    ready,
  );

  return {
    setProgress(p: number) {
      progress = clamp(p, 0, 1);
      request();
    },
    /** Camera offset from the keyframed view, radians (azimuth from +z towards -x, elevation up). */
    setOrbit(az: number, el: number) {
      orbitAz = az;
      orbitEl = el;
      request();
    },
    setShape(shape: GensetShape) {
      opts.shape = shape;
      rebuild(shape, true);
    },
    setShift(s: number) {
      shift = s;
      resize();
    },
    resize,
    render,
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      ro?.disconnect();
      disposeBuilt(built);
      scene.traverse((c) => {
        const m = (c as Mesh).material as Material | Material[] | undefined;
        (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => x.dispose());
      });
      Object.values(M).forEach((x) => (x as { dispose?: () => void }).dispose?.());
      env.dispose();
      gridTex.dispose();
      plate.dispose();
      logo?.dispose();
      renderer.dispose();
    },
  };
}

export type GensetScene = ReturnType<typeof createGensetScene>;
