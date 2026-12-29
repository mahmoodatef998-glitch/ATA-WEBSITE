/**
 * Three-free helpers of the 3D genset: the scroll windows (fractions of the scene progress 0–1) in which each part
 * moves into place, and the WebGL check. Three-free on purpose: the GSAP scene (src/components/motion/scenes.ts)
 * times its captions on the same windows without pulling Three.js into its chunk. The part keys match PART_KEYS
 * in src/content/genset3d-copy.ts.
 */
export type StageKey = "base" | "engine" | "alternator" | "cooling" | "controller" | "canopy" | "dims";

export const STAGES: readonly { key: StageKey; a: number; b: number }[] = [
  { key: "base", a: 0.02, b: 0.15 },
  { key: "engine", a: 0.13, b: 0.29 },
  { key: "alternator", a: 0.27, b: 0.41 },
  { key: "cooling", a: 0.37, b: 0.49 },
  { key: "controller", a: 0.45, b: 0.55 },
  { key: "canopy", a: 0.55, b: 0.86 },
  { key: "dims", a: 0.86, b: 0.97 },
];

/** WebGL, tested once on a throwaway canvas before Three.js is fetched. */
export function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") ?? c.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}
