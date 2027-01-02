/**
 * The rows the 3D home hero ships to the browser (src/components/home/GensetHero.tsx): every set with canopy
 * dimensions (container builds have none), in hub order then by rating. Figures only from the range data.
 */
import type { HeroModel } from "@/content/genset3d-copy";
import { ENGINE_FAMILIES, familyInfo, gensets } from "@/lib/gensets";

export const HERO_DEFAULT = "ATA-C150";

export function heroModels(): HeroModel[] {
  const order = ENGINE_FAMILIES.map((f) => f.key);
  return gensets
    .filter((g) => g.enclosed?.l && g.enclosed.w && g.enclosed.h)
    .sort((a, b) => order.indexOf(a.family) - order.indexOf(b.family) || a.prime.kva - b.prime.kva)
    .map((g) => ({
      slug: g.slug,
      code: g.code,
      family: g.family,
      brand: familyInfo(g.family).brand,
      prime: g.prime.kva,
      standby: g.standby.kva,
      l: g.enclosed!.l!,
      w: g.enclosed!.w!,
      h: g.enclosed!.h!,
      kg: g.enclosed!.kg ?? null,
      tank: g.enclosed!.tankL ?? null,
      cyl: g.engine.cylinders,
      layout: g.engine.layout,
      engine: g.engine.model,
      disp: g.engine.displacementL,
      alt: [g.alternator.leroySomer && `Leroy-Somer ${g.alternator.leroySomer}`, g.alternator.stamford && `Stamford ${g.alternator.stamford}`].filter(
        (x): x is string => Boolean(x),
      ),
      ctl: g.controller,
      noise: g.noiseDb,
    }));
}

/** The set a range opens on (generator hub and engine-family heroes): the one nearest 150 kVA prime. */
export function rangeDefault(models: HeroModel[]): HeroModel | undefined {
  return models.reduce<HeroModel | undefined>((a, b) => (!a || Math.abs(b.prime - 150) < Math.abs(a.prime - 150) ? b : a), undefined);
}
