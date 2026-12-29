/**
 * Puts the parametric 3D set (genset-scene.ts) on the home hero board (src/components/home/GensetHero.tsx), over
 * its poster. Two drivers:
 *   scroll  large screens: the GSAP scene "genset" (src/components/motion/scenes.ts) calls setProgress with the
 *           scroll position. The set first appears in the poster's pose, then opens up to where the scroll is.
 *   play    small screens: the picker's button (genset-picker.ts) runs the assembly once, in time.
 * Places the part tag and the dimension labels from the scene's screen anchors, and follows the picker
 * (MODEL_EVENT). Returns null without WebGL; the poster then stays, so nothing is lost.
 * Loaded only with a dynamic import, so Three.js is never part of first-load JS.
 */
import { createGensetScene, STAGES, type Anchor, type GensetScene, type StageKey } from "./genset-scene";
import { webglAvailable } from "./stages";
import { MODEL_EVENT, currentModel, localeOf, toShape } from "@/components/home/genset-data";
import { dimLabel, heroText, type HeroModel } from "@/content/genset3d-copy";

export type HeroMode = "scroll" | "play";
export type GensetHero = { setProgress: (p: number) => void; play: (done: () => void) => void; dispose: () => void };

const LOGO = "/images/3d/ata-mark.webp";
/** Scene progress of the poster's pose (public/images/hero/genset-3d.webp): assembled, before the dimension lines. */
const POSTER_P = 0.86;
const live = new WeakMap<HTMLElement, GensetHero>();

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** The part moving into place at progress p (null before the first one starts). */
function stageAt(p: number): StageKey | null {
  let k: StageKey | null = null;
  for (const s of STAGES) if (p >= s.a - 0.005) k = s.key;
  return p < STAGES[0].a ? null : k;
}

export async function mountGensetHero(root: HTMLElement, mode: HeroMode): Promise<GensetHero | null> {
  live.get(root)?.dispose();
  const board = root.querySelector<HTMLElement>(".g3d-board");
  if (!board || !webglAvailable()) return null;
  let model = await currentModel(root);
  if (!model || live.has(root)) return null; // no data, or another mount won the race
  const l = localeOf(root);
  const tag = board.querySelector<HTMLElement>(".g3d-tag");
  const dims = new Map([...board.querySelectorAll<HTMLElement>("[data-dim]")].map((e) => [e.dataset.dim ?? "", e] as const));
  const title = (k: StageKey) => root.querySelector(`[data-step="${k}"] h2`)?.textContent?.trim() ?? "";

  const setDims = (m: HeroModel) => {
    const text: Record<string, string> = { "dim-l": dimLabel(m.l, l), "dim-w": dimLabel(m.w, l), "dim-h": dimLabel(m.h, l), person: heroText[l].person };
    dims.forEach((el, k) => (el.textContent = text[k] ?? ""));
  };
  setDims(model);

  let active: StageKey | null = null;
  let tagW = 0;
  const onLayout = (anchors: Anchor[]) => {
    const bw = board.clientWidth;
    for (const a of anchors) {
      if (tag && a.key === active) {
        // The tag starts 1rem left of its tip (motion.css): keep it 12 px inside the board on both sides.
        const x = Math.min(Math.max(a.x, 28), bw - tagW + 4);
        tag.style.transform = `translate(${x}px, ${a.y}px)`;
        tag.style.setProperty("--tip", `${a.x - x}px`);
      }
      const d = dims.get(a.key);
      if (d) {
        d.style.transform = `translate(${a.x}px, ${a.y}px) translate(-50%, -50%)`;
        d.style.opacity = String(a.t);
      }
    }
  };

  const canvas = document.createElement("canvas");
  canvas.className = "g3d-canvas";
  canvas.setAttribute("aria-hidden", "true");
  board.insertBefore(canvas, board.querySelector(".g3d-labels"));

  let ready = false;
  let target = mode === "play" ? POSTER_P : 0;
  let shown = POSTER_P;
  let intro = mode === "scroll" ? 0 : 1; // 0 → 1: from the poster's pose to the scroll position
  let raf = 0;
  let pendingPlay: (() => void) | null = null;

  const show = (p: number) => {
    shown = p;
    scene?.setProgress(p);
    const k = stageAt(p);
    if (tag) {
      if (k !== active && k) {
        tag.textContent = title(k);
        tagW = tag.offsetWidth;
      }
      const s = STAGES.find((x) => x.key === k);
      tag.style.opacity = s && k !== "dims" && p <= s.b + 0.04 ? "1" : "0";
    }
    active = k;
  };

  const loop = (fn: (now: number) => boolean) => {
    cancelAnimationFrame(raf);
    const step = (now: number) => {
      raf = fn(now) ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  };
  /** Tween the shown progress from where it is to `to`, then call `then`. */
  const tween = (to: number, ms: number, then?: () => void) => {
    const from = shown;
    const t0 = performance.now();
    loop((now) => {
      const k = Math.min(1, (now - t0) / ms);
      show(from + (to - from) * ease(k));
      if (k < 1) return true;
      then?.();
      return false;
    });
  };
  const runPlay = (done: () => void) => tween(0, 1100, () => tween(1, 7600, done));

  let scene: GensetScene | null = null;
  try {
    scene = createGensetScene({
      canvas,
      shape: toShape(model),
      logoUrl: LOGO,
      onLayout,
      maxPixelRatio: mode === "play" ? 1.5 : 2,
      onReady: () => {
        ready = true;
        show(POSTER_P);
        root.classList.add("g3d-live"); // the canvas fades in over the poster
        if (mode === "scroll") {
          const t0 = performance.now() + 350;
          loop((now) => {
            intro = Math.min(1, Math.max(0, (now - t0) / 1500));
            show(POSTER_P + (target - POSTER_P) * ease(intro));
            return intro < 1;
          });
        } else if (pendingPlay) {
          const done = pendingPlay;
          pendingPlay = null;
          window.setTimeout(() => runPlay(done), 300);
        }
      },
    });
  } catch {
    canvas.remove();
    return null;
  }

  const onModel = (e: Event) => {
    model = (e as CustomEvent<HeroModel>).detail;
    scene?.setShape(toShape(model));
    setDims(model);
  };
  root.addEventListener(MODEL_EVENT, onModel);

  const hero: GensetHero = {
    setProgress(p) {
      target = p;
      if (ready && intro >= 1) show(p);
    },
    play(done) {
      if (ready) runPlay(done);
      else pendingPlay = done;
    },
    dispose() {
      cancelAnimationFrame(raf);
      root.removeEventListener(MODEL_EVENT, onModel);
      scene?.dispose();
      scene = null;
      canvas.remove();
      root.classList.remove("g3d-live");
      if (tag) tag.removeAttribute("style");
      dims.forEach((d) => d.removeAttribute("style"));
      if (live.get(root) === hero) live.delete(root);
    },
  };
  // A lost context (GPU reset, too many contexts) hands the board back to the poster.
  canvas.addEventListener("webglcontextlost", () => hero.dispose(), { once: true });
  live.set(root, hero);
  return hero;
}
