import { describe, expect, it } from "vitest";
import { buildWorld } from "./world";
import { frameAt, stateAt, VIEW } from "./story";

// The ATA-C150's canopy size (src/content/gensets/), as the home hero passes it.
const world = buildWorld({ l: 3894, w: 1355, h: 2207 });
const steps = Array.from({ length: 41 }, (_, i) => i / 10); // 0 → 4, the whole story
const nums = (d: string) => (d.match(/-?\d+(\.\d+)?(e-?\d+)?/g) ?? []).map(Number);

describe("spark hero drawing", () => {
  it("draws every frame of the story with finite paths", () => {
    for (const small of [false, true])
      for (const p of steps) {
        const fr = frameAt(world, p, small, false);
        expect(fr.items.length).toBeGreaterThan(40);
        for (const it of fr.items) {
          expect(it.d).toMatch(/^M/);
          expect(it.d).not.toMatch(/NaN|Infinity/);
          expect(it.c.length).toBeGreaterThan(0);
        }
        for (const m of fr.marks) if (m) expect(m.every(Number.isFinite)).toBe(true); // null: behind the camera
      }
  });

  it("mirrors the drawing for Arabic, but never the logo", () => {
    for (const p of [0, 0.5, 1.4]) {
      const ltr = frameAt(world, p, false, false);
      const rtl = frameAt(world, p, false, true);
      expect(rtl.items.length).toBe(ltr.items.length);
      // Every x mirrors about the centre of the view; every y stays.
      const a = nums(ltr.items[0].d);
      const b = nums(rtl.items[0].d);
      for (let i = 0; i < a.length; i += 2) {
        expect(b[i]).toBeCloseTo(VIEW.w - a[i], 0);
        expect(b[i + 1]).toBeCloseTo(a[i + 1], 0);
      }
    }
    // Wherever the canopy is closed (the logo shows), its transform keeps a positive x scale in both directions,
    // so the mark reads the right way round; with the canopy open it is hidden.
    for (const p of [0, 0.2, 2.4, 4])
      for (const mirror of [false, true]) {
        const logo = frameAt(world, p, false, mirror).logo;
        expect(logo).toMatch(/^matrix\(/);
        expect(nums(logo ?? "")[0]).toBeGreaterThan(0);
      }
    expect(frameAt(world, 1, false, false).logo).toBeNull();
  });

  it("tells the story in order: canopy, panel, door, lever, building", () => {
    const at = (p: number) => stateAt(p);
    expect(at(0).canopy).toBeCloseTo(0);
    expect(at(1).canopy).toBeCloseTo(1);
    expect(at(2).panel).toBeCloseTo(0); // assembled
    expect(at(2).door).toBeCloseTo(0);
    expect(at(3).door).toBeCloseTo(1);
    expect(at(3.1).lever).toBeCloseTo(1);
    expect(at(3).floors).toBeCloseTo(0);
    expect(at(4).floors).toBeCloseTo(1);
    // The spark is on a cable only between stations, never at rest on the first scene.
    expect(frameAt(world, 0, false, false).spark).toBeNull();
    expect(frameAt(world, 3.4, false, false).spark).not.toBeNull();
  });
});
