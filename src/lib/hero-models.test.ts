import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { PART_KEYS, dimLabel, modelHref, optionLabel, sheetHref, specRows, stageCopy } from "@/content/genset3d-copy";
import { STAGES } from "@/components/three/stages";
import { gensets } from "@/lib/gensets";
import { HERO_DEFAULT, heroModels } from "./hero-models";

const models = heroModels();
const bad = /undefined|NaN|null|\[object/;

describe("3D home hero data", () => {
  it("ships every set with canopy dimensions, the default first in its family", () => {
    expect(models.length).toBe(gensets.filter((g) => g.enclosed?.l && g.enclosed.w && g.enclosed.h).length);
    expect(models.length).toBeGreaterThan(100);
    expect(models.some((m) => m.code === HERO_DEFAULT)).toBe(true);
    for (const m of models) expect(m.l > 0 && m.w > 0 && m.h > 0).toBe(true);
  });

  it("captions follow the 3D stages, the last stage being the card", () => {
    expect([...PART_KEYS, "dims"]).toEqual(STAGES.map((s) => s.key));
  });

  it("writes complete copy for every model in both languages", () => {
    for (const l of ["en", "ar"] as const) {
      for (const m of models) {
        const parts = stageCopy(m, l);
        for (const k of PART_KEYS) {
          expect(parts[k].title).toBeTruthy();
          expect(parts[k].body, `${m.code} ${k} ${l}`).not.toMatch(bad);
        }
        for (const [k, v] of specRows(m, l)) expect(`${k} ${v}`, `${m.code} ${l}`).not.toMatch(bad);
        expect(optionLabel(m, l)).toContain(m.code);
        expect(dimLabel(m.l, l)).not.toMatch(bad);
      }
    }
  });

  it("links to pages and datasheets that exist", () => {
    for (const m of models) {
      expect(modelHref(m, "en")).toBe(`/en/generators/${m.family}/${m.slug}`);
      expect(existsSync(join(process.cwd(), "public", sheetHref(m)))).toBe(true);
    }
  });
});
