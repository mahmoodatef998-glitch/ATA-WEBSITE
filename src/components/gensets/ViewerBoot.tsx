"use client";

import { useEffect } from "react";
import { SHAPE_EVENT } from "./viewer-events";

/**
 * Boots one 3D board (ModelVisual.tsx, RangeVisual.tsx). On idle it checks for WebGL and shows the "View in 3D"
 * button; large screens also load the viewer by themselves once the board comes into view. Three.js arrives only
 * through the dynamic import of src/components/three/genset-viewer.ts, so it is never part of first-load JS; phones
 * (and the mobile Lighthouse run) fetch it only on a tap, or on a pick in the range explorer.
 * A board with a model picker ([data-g3x-pick], RangeVisual) also gets range-picker.ts on idle; its SHAPE_EVENT
 * swaps the running set, or loads the viewer on the set just picked.
 */
export function ViewerBoot({ id }: { id: string }) {
  useEffect(() => {
    const root = document.getElementById(id);
    if (!root) return;
    const btn = root.querySelector<HTMLButtonElement>("[data-g3v-load]");
    let dead = false;
    type Viewer = import("@/components/three/genset-viewer").GensetViewer;
    type ViewerModule = typeof import("@/components/three/genset-viewer");
    let viewer: Viewer | null = null;
    let mod: ViewerModule | null = null;
    let unpick: (() => void) | undefined;
    let loading = false;
    let io: IntersectionObserver | null = null;

    const load = () => {
      if (viewer || loading || dead) return;
      loading = true;
      if (btn) {
        btn.disabled = true;
        btn.dataset.busy = "";
      }
      io?.disconnect();
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      import("@/components/three/genset-viewer")
        .then((m) => {
          if (dead) return;
          mod = m;
          viewer = m.mountGensetViewer(root, { sway: !still, intro: !still });
          if (btn) btn.hidden = true;
        })
        .catch(() => {
          loading = false;
          if (btn) {
            btn.disabled = false;
            delete btn.dataset.busy;
          }
        });
    };

    const onShape = () => {
      const board = root.querySelector<HTMLElement>(".g3d-board");
      const shape = board && mod?.shapeOf(board);
      if (viewer && shape) viewer.setShape(shape);
      else load(); // reads the new set from the board
    };

    const start = async () => {
      if (dead) return;
      if (root.querySelector("[data-g3x-pick]")) {
        void import("./range-picker")
          .then((p) => {
            if (!dead) unpick = p.mountRangePicker(root);
          })
          .catch(() => {}); // the card stays on the opening set
      }
      const { webglAvailable } = await import("@/components/three/stages");
      if (dead || !webglAvailable()) return;
      if (btn) btn.hidden = false;
      if (matchMedia("(min-width: 1024px)").matches && "IntersectionObserver" in window) {
        io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && load(), { rootMargin: "120px" });
        io.observe(root);
      }
    };
    btn?.addEventListener("click", load);
    root.addEventListener(SHAPE_EVENT, onShape);
    const idle = window.requestIdleCallback ? window.requestIdleCallback(() => void start(), { timeout: 2500 }) : window.setTimeout(() => void start(), 1500);

    return () => {
      dead = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      io?.disconnect();
      btn?.removeEventListener("click", load);
      root.removeEventListener(SHAPE_EVENT, onShape);
      unpick?.();
      viewer?.dispose();
    };
  }, [id]);
  return null;
}
