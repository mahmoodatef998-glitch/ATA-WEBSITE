/**
 * Model picker of the home hero (GensetHero.tsx), loaded on idle by GensetBoot. Swaps the card's figures and links
 * and the part captions to the chosen model, and tells the 3D scene (genset-hero.ts) with MODEL_EVENT. Also runs
 * the "watch it assemble in 3D" button of small screens, which loads Three.js only when pressed.
 */
import { modelHref, sheetHref, specRows, stageCopy, PART_KEYS } from "@/content/genset3d-copy";
import { MODEL_EVENT, loadModels, localeOf } from "./genset-data";

type Hero = { play: (done: () => void) => void; dispose: () => void };

export function mountPicker(root: HTMLElement): () => void {
  const l = localeOf(root);
  const sel = root.querySelector<HTMLSelectElement>("[data-g3d-pick]");
  const q = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s);
  const offs: (() => void)[] = [];

  let alive = true;

  if (sel) {
    const initial = sel.value;
    const onChange = async () => {
      const list = await loadModels();
      if (!alive) return;
      const m = list.find((x) => x.slug === sel.value);
      if (!m) {
        if (!list.length) sel.value = initial; // no data: stay on the model the card shows
        return;
      }
      if (m.code === root.dataset.model) return;
      root.dataset.model = m.code;
      const parts = stageCopy(m, l);
      for (const k of PART_KEYS) {
        const b = q(`[data-step="${k}"] [data-b]`);
        if (b) b.textContent = parts[k].body;
      }
      specRows(m, l).forEach(([, v], i) => {
        const dd = q(`[data-spec="${i}"]`);
        if (dd) dd.textContent = v;
      });
      q<HTMLAnchorElement>("[data-g3d-sheet]")?.setAttribute("href", sheetHref(m));
      q<HTMLAnchorElement>("[data-g3d-model]")?.setAttribute("href", modelHref(m, l));
      const code = q("[data-g3d-code]");
      if (code) code.textContent = m.code;
      root.dispatchEvent(new CustomEvent(MODEL_EVENT, { detail: m }));
    };
    // The rows are fetched when the picker is first touched (the 3D scene fetches them on large screens).
    const warm = () => void loadModels();
    sel.addEventListener("focus", warm, { once: true });
    sel.addEventListener("pointerdown", warm, { once: true });
    sel.addEventListener("change", onChange);
    sel.disabled = false;
    offs.push(() => {
      sel.removeEventListener("focus", warm);
      sel.removeEventListener("pointerdown", warm);
      sel.removeEventListener("change", onChange);
      sel.disabled = true;
    });
  }

  // Small screens: the assembly plays in 3D on request (the scroll scene does it on large ones).
  const btn = q<HTMLButtonElement>("[data-g3d-play]");
  let hero: Hero | null = null;
  if (btn) {
    const label = btn.querySelector("[data-g3d-play-label]");
    const onClick = async () => {
      btn.disabled = true;
      btn.setAttribute("data-busy", "");
      try {
        if (!hero) {
          const mod = await import("@/components/three/genset-hero");
          if (!alive) return;
          hero = await mod.mountGensetHero(root, "play");
          if (!alive) return void hero?.dispose();
        }
      } catch {
        hero = null;
      }
      btn.removeAttribute("data-busy");
      if (!hero) {
        btn.hidden = true; // no WebGL: the poster stays
        return;
      }
      btn.setAttribute("data-playing", "");
      hero.play(() => {
        btn.removeAttribute("data-playing");
        btn.disabled = false;
        if (label && btn.dataset.replay) label.textContent = btn.dataset.replay;
      });
    };
    btn.addEventListener("click", onClick);
    offs.push(() => btn.removeEventListener("click", onClick));
  }

  return () => {
    alive = false;
    offs.forEach((f) => f());
    hero?.dispose();
  };
}
