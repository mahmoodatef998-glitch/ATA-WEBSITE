"use client";

import { useEffect } from "react";

/**
 * The hero's only client component, and it renders nothing: on idle it loads genset-picker.ts (its own chunk),
 * which enables the model picker and the "watch it in 3D" button. Three.js loads later still, and only on demand.
 */
export function GensetBoot({ id }: { id: string }) {
  useEffect(() => {
    const root = document.getElementById(id);
    if (!root) return;
    let undo: (() => void) | undefined;
    let gone = false;
    const start = () => {
      import("./genset-picker")
        .then((m) => {
          if (!gone) undo = m.mountPicker(root);
        })
        .catch(() => {}); // the card stays on the default model
    };
    const idle = "requestIdleCallback" in window;
    const handle = idle ? window.requestIdleCallback(start, { timeout: 2000 }) : window.setTimeout(start, 1200);
    return () => {
      gone = true;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      undo?.();
    };
  }, [id]);
  return null;
}
