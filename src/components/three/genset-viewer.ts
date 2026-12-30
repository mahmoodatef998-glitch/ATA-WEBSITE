/**
 * A hand-turned 3D view of one generating set: the parametric scene (genset-scene.ts) fully assembled, with its
 * dimension lines and the 1.75 m scale figure. Mounted on a `.g3d-board` over its photo (ModelVisual.tsx), by the
 * ViewerBoot island. Drag (mouse, pen, or a sideways swipe) or the turn buttons rotate it; a slow sway runs until
 * the first touch, only while the board is on screen, and never under reduced motion.
 * Loaded only with a dynamic import, so Three.js is never part of first-load JS. Returns null without WebGL; the
 * photo then stays, so nothing is lost.
 */
import { createGensetScene, type Anchor, type GensetScene, type GensetShape } from "./genset-scene";
import { webglAvailable } from "./stages";

export type GensetViewer = {
  /** Swap the set (home picker); `labels` are the new texts for the `[data-dim]` captions. */
  setShape: (shape: GensetShape, labels?: Record<string, string>) => void;
  /** Run the assembly from the bare base frame, then call `done`. */
  play: (done?: () => void) => void;
  dispose: () => void;
};

const LOGO = "/images/3d/ata-mark.webp";
const live = new WeakMap<HTMLElement, GensetViewer>();
const EL_MIN = -0.16;
const EL_MAX = 0.62;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The set drawn on a board, from its data attributes (mm). */
export function shapeOf(board: HTMLElement): GensetShape | null {
  const d = board.dataset;
  const l = Number(d.l);
  const w = Number(d.w);
  const h = Number(d.h);
  if (!(l > 0 && w > 0 && h > 0)) return null;
  const cyl = Number(d.cyl);
  return { code: d.code ?? "", l, w, h, cylinders: cyl > 0 ? cyl : null, layout: d.layout === "V" || d.layout === "inline" ? d.layout : null };
}

export function mountGensetViewer(root: HTMLElement, opts: { sway: boolean; intro: boolean }): GensetViewer | null {
  live.get(root)?.dispose();
  const board = root.querySelector<HTMLElement>(".g3d-board");
  const shape = board && shapeOf(board);
  if (!board || !shape || !webglAvailable()) return null;
  const dims = new Map([...board.querySelectorAll<HTMLElement>("[data-dim]")].map((e) => [e.dataset.dim ?? "", e] as const));

  const onLayout = (anchors: Anchor[]) => {
    for (const a of anchors) {
      const d = dims.get(a.key);
      if (!d) continue;
      d.style.transform = `translate(${a.x}px, ${a.y}px) translate(-50%, -50%)`;
      d.style.opacity = String(a.t);
    }
  };

  const canvas = document.createElement("canvas");
  canvas.className = "g3d-canvas g3v-canvas";
  canvas.setAttribute("aria-hidden", "true");
  board.insertBefore(canvas, board.querySelector(".g3d-labels"));

  // Orbit: `tgt` is where the hand (or the sway) wants the camera, `cur` eases towards it every frame.
  const tgt = { az: 0, el: 0 };
  const cur = { az: 0, el: 0 };
  let progress = opts.intro ? 0.6 : 1;
  let touched = !opts.sway;
  let visible = true;
  let raf = 0;
  let tween: { from: number; to: number; t0: number; ms: number; then?: () => void } | null = null;
  let scene: GensetScene | null = null;

  const frame = (now: number) => {
    raf = 0;
    if (!scene) return;
    if (!touched && visible) tgt.az = 0.5 * Math.sin(now / 2600);
    cur.az += (tgt.az - cur.az) * 0.14;
    cur.el += (tgt.el - cur.el) * 0.14;
    scene.setOrbit(cur.az, cur.el);
    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.ms);
      progress = tween.from + (tween.to - tween.from) * ease(k);
      scene.setProgress(progress);
      if (k >= 1) {
        const then = tween.then;
        tween = null;
        then?.();
      }
    }
    const settling = Math.abs(tgt.az - cur.az) > 0.0005 || Math.abs(tgt.el - cur.el) > 0.0005;
    if (tween || settling || (!touched && visible)) raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    if (!raf && scene) raf = requestAnimationFrame(frame);
  };
  const run = (to: number, ms: number, then?: () => void) => {
    tween = { from: progress, to, t0: performance.now(), ms, then };
    kick();
  };

  try {
    scene = createGensetScene({
      canvas,
      shape,
      logoUrl: LOGO,
      onLayout,
      maxPixelRatio: 2,
      onReady: () => {
        scene?.setProgress(progress);
        root.classList.add("g3d-live"); // the canvas fades in over the photo
        if (opts.intro) window.setTimeout(() => run(1, 2400), 250);
        kick();
      },
    });
  } catch {
    canvas.remove();
    return null;
  }

  // Drag to turn. touch-action: pan-y (motion.css) leaves vertical swipes to the page.
  let drag: { id: number; x: number; y: number; az: number; el: number } | null = null;
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    touched = true;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, az: tgt.az, el: tgt.el };
    canvas.setPointerCapture(e.pointerId);
    root.dataset.dragging = "";
  };
  const onMove = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const w = Math.max(1, canvas.clientWidth);
    tgt.az = drag.az - ((e.clientX - drag.x) / w) * Math.PI * 1.15;
    tgt.el = clamp(drag.el + ((e.clientY - drag.y) / w) * 1.2, EL_MIN, EL_MAX);
    kick();
  };
  const onUp = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    delete root.dataset.dragging;
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  // The turn buttons (keyboard and screen-reader users): a quarter turn each way.
  const onTurn = (e: Event) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("[data-g3v-turn]");
    if (!b) return;
    touched = true;
    tgt.az += (Number(b.dataset.g3vTurn) || 0) * (Math.PI / 4);
    kick();
  };
  root.addEventListener("click", onTurn);

  const io =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([en]) => {
          visible = en.isIntersecting;
          if (visible) kick();
        })
      : null;
  io?.observe(board);

  const viewer: GensetViewer = {
    setShape(next, labels) {
      scene?.setShape(next);
      if (labels) dims.forEach((el, k) => (el.textContent = labels[k] ?? el.textContent));
    },
    play(done) {
      progress = 0;
      scene?.setProgress(0);
      run(1, 7000, done);
    },
    dispose() {
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
      root.removeEventListener("click", onTurn);
      scene?.dispose();
      scene = null;
      canvas.remove();
      root.classList.remove("g3d-live");
      delete root.dataset.dragging;
      dims.forEach((d) => d.removeAttribute("style"));
      if (live.get(root) === viewer) live.delete(root);
    },
  };
  // A lost context (GPU reset, too many contexts) hands the board back to the photo.
  canvas.addEventListener("webglcontextlost", () => viewer.dispose(), { once: true });
  live.set(root, viewer);
  return viewer;
}
