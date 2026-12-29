/**
 * Shared by the lazy hero scripts (genset-picker.ts and src/components/three/genset-hero.ts): the model list
 * (fetched once from the static /api/hero-models), the model on show (root[data-model], GensetHero.tsx) and the
 * event the picker sends when it changes.
 */
import type { GensetShape } from "@/components/three/genset-scene";
import type { HeroModel } from "@/content/genset3d-copy";
import type { Locale } from "@/i18n/routing";

export const MODEL_EVENT = "g3d:model";

const MODELS_URL = "/api/hero-models";
let pending: Promise<HeroModel[]> | null = null;

/** One request per page view; a failed one is forgotten so the next call tries again. */
export function loadModels(): Promise<HeroModel[]> {
  pending ??= fetch(MODELS_URL)
    .then((r) => (r.ok ? (r.json() as Promise<HeroModel[]>) : Promise.reject(new Error(String(r.status)))))
    .catch(() => {
      pending = null;
      return [];
    });
  return pending;
}

export async function currentModel(root: HTMLElement) {
  const list = await loadModels();
  return list.find((m) => m.code === root.dataset.model) ?? list[0];
}

export const localeOf = (root: HTMLElement): Locale => (root.dataset.locale === "ar" ? "ar" : "en");

export const toShape = (m: HeroModel): GensetShape => ({ code: m.code, l: m.l, w: m.w, h: m.h, cylinders: m.cyl, layout: m.layout });
