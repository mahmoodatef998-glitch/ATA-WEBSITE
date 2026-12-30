"use client";

import { useEffect } from "react";

/**
 * Boots one 3D board (ModelVisual.tsx). On idle it checks for WebGL and shows the "View in 3D" button; large
 * screens also load the viewer by themselves once the board comes into view. Three.js arrives only through the
 * dynamic import of src/components/three/genset-viewer.ts, so it is never part of first-load JS; phones (and the
 * mobile Lighthouse run) fetch it only on a tap.
 */
export function ViewerBoot({ id }: { id: string }) {
  useEffect(() => {
    const root = document.getElementById(id);
    if (!root) return;
    const btn = root.querySelector<HTMLButtonElement>("[data-g3v-load]");
    let dead = false;
    let viewer: { dispose: () => void } | null = null;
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

    const start = async () => {
      if (dead) return;
      const { webglAvailable } = await import("@/components/three/stages");
      if (dead || !webglAvailable()) return;
      if (btn) btn.hidden = false;
      if (matchMedia("(min-width: 1024px)").matches && "IntersectionObserver" in window) {
        io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && load(), { rootMargin: "120px" });
        io.observe(root);
      }
    };
    btn?.addEventListener("click", load);
    const idle = window.requestIdleCallback ? window.requestIdleCallback(() => void start(), { timeout: 2500 }) : window.setTimeout(() => void start(), 1500);

    return () => {
      dead = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      io?.disconnect();
      btn?.removeEventListener("click", load);
      viewer?.dispose();
    };
  }, [id]);
  return null;
}
