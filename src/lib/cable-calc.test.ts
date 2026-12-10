import { describe, expect, it } from "vitest";
import {
  designCurrent, nextBreaker, r90, sizeCable, tabulatedRating, validate, voltageDrop, type CalcInput,
} from "./cable-calc";

const base: CalcInput = {
  phases: 3, load: 55, loadUnit: "kW", powerFactor: 0.85, lengthM: 50,
  method: "C", conductor: "cu", ambientC: 30, grouped: 1, maxVdPct: 4,
};

describe("designCurrent", () => {
  it("three-phase kW → A", () => expect(designCurrent(base)).toBeCloseTo(93.39, 1));
  it("single-phase kW → A", () =>
    expect(designCurrent({ phases: 1, load: 5, loadUnit: "kW", powerFactor: 1 })).toBeCloseTo(21.74, 2));
  it("amps pass through", () => expect(designCurrent({ ...base, load: 120, loadUnit: "A" })).toBe(120));
});

describe("helpers", () => {
  it("next standard breaker", () => {
    expect(nextBreaker(93.4)).toBe(100);
    expect(nextBreaker(100)).toBe(100);
    expect(nextBreaker(2000)).toBeNull();
  });
  it("copper resistance at 90 °C (16 mm²)", () => expect(r90("cu", 16)).toBeCloseTo(1.466, 3));
  it("aluminium not offered below 16 mm²", () => expect(tabulatedRating("al", 3, "C", 10)).toBeNull());
  it("voltage drop matches BS 7671 mV/A/m order of magnitude", () => {
    // 16 mm² Cu 3-ph, pf 1: ≈ 2.54 mV/A/m → 100 A × 100 m ≈ 25.4 V
    expect(voltageDrop("cu", 16, 3, 100, 100, 1)).toBeCloseTo(25.4, 0);
  });
});

describe("sizeCable", () => {
  it("55 kW, 50 m, clipped direct → 25 mm² on a 100 A breaker", () => {
    const r = sizeCable(base);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.breaker).toBe(100);
    expect(r.size).toBe(25); // 16 mm² = 94 A < 100 A; 25 mm² = 124 A
    expect(r.governedBy).toBe("current");
    expect(r.vdPct).toBeCloseTo(1.68, 1); // √3·93.4·50·(0.927·0.85 + 0.085·0.527)/1000 ≈ 6.7 V
  });

  it("long run is governed by voltage drop", () => {
    const r = sizeCable({ ...base, lengthM: 250 });
    expect(r.ok && r.governedBy).toBe("voltage-drop");
  });

  it("hot ambient and grouping increase the size", () => {
    const cool = sizeCable(base);
    const hot = sizeCable({ ...base, ambientC: 50, grouped: 4 });
    expect(cool.ok && hot.ok).toBe(true);
    if (cool.ok && hot.ok) expect(hot.size).toBeGreaterThan(cool.size);
  });

  it("aluminium needs a larger size than copper", () => {
    const cu = sizeCable({ ...base, load: 150 });
    const al = sizeCable({ ...base, load: 150, conductor: "al" });
    if (cu.ok && al.ok) expect(al.size).toBeGreaterThan(cu.size);
    else throw new Error("expected both ok");
  });

  it("rejects invalid input", () => {
    expect(validate({ ...base, powerFactor: 1.2 })).toBe(false);
    expect(sizeCable({ ...base, lengthM: 0 }).ok).toBe(false);
    expect(sizeCable({ ...base, grouped: 12 }).ok).toBe(false);
  });

  it("too large load reports too-large", () => {
    const r = sizeCable({ ...base, load: 1500 });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe("too-large");
  });
});
