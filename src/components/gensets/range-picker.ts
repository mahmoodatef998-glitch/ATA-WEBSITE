/**
 * Model picker of the range explorer (RangeVisual.tsx), loaded on idle by ViewerBoot. Writes the chosen set onto the
 * board (its data attributes and dimension labels), swaps the card's figures and links, then sends SHAPE_EVENT so
 * ViewerBoot turns the 3D set into the new one (or loads the viewer, if it is not running yet).
 */
import { dimLabel, modelHref, sheetHref, specRows } from "@/content/genset3d-copy";
import { loadModels, localeOf } from "@/components/home/genset-data";
import { SHAPE_EVENT } from "./viewer-events";

export function mountRangePicker(root: HTMLElement): () => void {
  const sel = root.querySelector<HTMLSelectElement>("[data-g3x-pick]");
  const board = root.querySelector<HTMLElement>(".g3d-board");
  if (!sel || !board) return () => {};
  const l = localeOf(root);
  const q = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s);
  const initial = sel.value;
  let alive = true;

  const onChange = async () => {
    const list = await loadModels();
    if (!alive) return;
    const m = list.find((x) => x.slug === sel.value);
    if (!m) {
      if (!list.length) sel.value = initial; // no data: stay on the set the card shows
      return;
    }
    if (m.code === root.dataset.model) return;
    root.dataset.model = m.code;
    const d = board.dataset;
    d.code = m.code;
    d.l = String(m.l);
    d.w = String(m.w);
    d.h = String(m.h);
    d.cyl = m.cyl ? String(m.cyl) : "";
    d.layout = m.layout ?? "";
    const labels: Record<string, string> = { "dim-l": dimLabel(m.l, l), "dim-w": dimLabel(m.w, l), "dim-h": dimLabel(m.h, l) };
    board.querySelectorAll<HTMLElement>("[data-dim]").forEach((el) => {
      const t = labels[el.dataset.dim ?? ""];
      if (t) el.textContent = t;
    });
    specRows(m, l).forEach(([, v], i) => {
      const dd = q(`[data-spec="${i}"]`);
      if (dd) dd.textContent = v;
    });
    q<HTMLAnchorElement>("[data-g3x-sheet]")?.setAttribute("href", sheetHref(m));
    q<HTMLAnchorElement>("[data-g3x-model]")?.setAttribute("href", modelHref(m, l));
    const code = q("[data-g3x-code]");
    if (code) code.textContent = m.code;
    root.dispatchEvent(new CustomEvent(SHAPE_EVENT));
  };

  // The rows are fetched when the picker is first touched.
  const warm = () => void loadModels();
  sel.addEventListener("focus", warm, { once: true });
  sel.addEventListener("pointerdown", warm, { once: true });
  sel.addEventListener("change", onChange);
  sel.disabled = false;

  return () => {
    alive = false;
    sel.removeEventListener("focus", warm);
    sel.removeEventListener("pointerdown", warm);
    sel.removeEventListener("change", onChange);
    sel.disabled = true;
  };
}
