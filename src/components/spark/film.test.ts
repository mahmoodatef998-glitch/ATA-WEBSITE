import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { buildWorld } from "./world";
import { VIEW } from "./story";
import { FILM, FILM_FRAMES, filmAt, filmSrc, realSrc, REAL_AT, sceneAt, SCENES, timeOf } from "./film";
import { phoneFit } from "./fit";

const world = buildWorld({ l: 3894, w: 1355, h: 2207 });
const fs = Array.from({ length: 401 }, (_, i) => i / 400);

describe("spark hero film", () => {
  it("runs the story forward with the scroll, then the last beat", () => {
    let last = filmAt(0);
    expect(last).toEqual({ p: 0, t: timeOf(0), wipe: 0, push: 0 });
    for (const f of fs) {
      const s = filmAt(f);
      expect(s.p).toBeGreaterThanOrEqual(last.p);
      expect(s.t).toBeGreaterThanOrEqual(last.t);
      expect(s.wipe).toBeGreaterThanOrEqual(last.wipe);
      // The photo wipes in only once the story is over, and settles only once it is in.
      if (s.wipe > 0) expect(s.p).toBe(SCENES - 1);
      if (s.push > 0) expect(s.wipe).toBe(1);
      last = s;
    }
    expect(filmAt(1)).toEqual({ p: SCENES - 1, t: timeOf(SCENES - 1), wipe: 1, push: 1 });
    expect(filmAt(REAL_AT).wipe).toBe(0);
  });

  it("holds each scene on its own frame, where the rail's links go", () => {
    for (let i = 0; i < SCENES; i++) {
      const s = filmAt(sceneAt(i));
      expect(s.p).toBe(i);
      expect(Math.floor(s.t * FILM.fps)).toBe(i * FILM.frames);
    }
    expect(Math.floor(timeOf(SCENES - 1) * FILM.fps)).toBe(FILM_FRAMES - 1);
  });

  it("has a film for every screen, language and paper, and the phones' photo", () => {
    for (const wide of [false, true])
      for (const ar of [false, true])
        for (const dark of [false, true]) expect(existsSync(join(process.cwd(), "public", filmSrc(wide, ar, dark)))).toBe(true);
    for (const ar of [false, true]) expect(existsSync(join(process.cwd(), "public", realSrc(ar)))).toBe(true);
  });

  it("fits each scene's subject to the phone frame, in both languages", () => {
    for (const rtl of [false, true])
      for (let i = 0; i < SCENES; i++) {
        const fit = phoneFit(world, i, rtl);
        expect(fit.f).toBeGreaterThanOrEqual(0.8);
        expect(fit.f).toBeLessThanOrEqual(1.75);
        expect(Math.abs(fit.x)).toBeLessThan(VIEW.w * 2);
        expect(Math.abs(fit.y)).toBeLessThan(VIEW.h * 2);
      }
  });
});
