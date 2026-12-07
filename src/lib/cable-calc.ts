/**
 * Indicative LV cable sizing (pure functions, unit-tested).
 *
 * Basis: multicore armoured XLPE (90 °C) cables, tabulated current ratings per
 * BS 7671 Table 4E4A / IEC 60364-5-52 at 30 °C ambient; conductor resistance per
 * IEC 60228 class 2, corrected to 90 °C; correction factors per IEC 60364-5-52
 * Tables B.52.14 (ambient) and B.52.17 (grouping, single layer).
 * Aluminium ratings are approximated from copper by the conductivity ratio.
 * Results are indicative and must be verified by a qualified engineer.
 */

export const SIZES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300] as const;
export type Size = (typeof SIZES)[number];

export type Method = "C" | "E"; // C = clipped direct to wall; E = on perforated tray / free air
export type Conductor = "cu" | "al";
export type Phases = 1 | 3;

/** Copper, XLPE 90 °C, multicore armoured, 30 °C ambient (A). Index matches SIZES. */
export const CU_RATING: Record<Phases, Record<Method, number[]>> = {
  1: {
    C: [27, 36, 49, 62, 85, 110, 146, 180, 219, 279, 338, 392, 451, 515, 607, 698],
    E: [29, 39, 52, 66, 90, 115, 152, 188, 228, 291, 354, 410, 472, 539, 636, 732],
  },
  3: {
    C: [23, 31, 42, 53, 73, 94, 124, 154, 187, 238, 289, 335, 386, 441, 520, 599],
    E: [25, 33, 44, 56, 78, 99, 131, 162, 197, 251, 304, 353, 406, 463, 546, 628],
  },
};

/** Aluminium rating ≈ copper × √(ρCu/ρAl) ≈ 0.77 (conservative). Aluminium from 16 mm² only. */
export const AL_FACTOR = 0.77;
export const AL_MIN_SIZE = 16;

/** IEC 60228 class 2 max DC resistance at 20 °C (Ω/km). */
const R20: Record<Conductor, Partial<Record<Size, number>>> = {
  cu: { 1.5: 12.1, 2.5: 7.41, 4: 4.61, 6: 3.08, 10: 1.83, 16: 1.15, 25: 0.727, 35: 0.524, 50: 0.387, 70: 0.268, 95: 0.193, 120: 0.153, 150: 0.124, 185: 0.0991, 240: 0.0754, 300: 0.0601 },
  al: { 16: 1.91, 25: 1.2, 35: 0.868, 50: 0.641, 70: 0.443, 95: 0.32, 120: 0.253, 150: 0.206, 185: 0.164, 240: 0.125, 300: 0.1 },
};
const ALPHA: Record<Conductor, number> = { cu: 0.00393, al: 0.00403 };

/** Resistance at 90 °C operating temperature (Ω/km). */
export const r90 = (c: Conductor, s: Size) => {
  const r = R20[c][s];
  if (r === undefined) throw new Error(`No ${c} data for ${s} mm²`);
  return r * (1 + ALPHA[c] * 70);
};

/** Approximate reactance of multicore cables per conductor (Ω/km). */
export const reactance = (s: Size) => (s <= 35 ? 0.085 : s <= 95 ? 0.08 : 0.075);

/** IEC 60364-5-52 Table B.52.14, 90 °C insulation, cables in air. */
export const AMBIENT_FACTORS: Record<number, number> = { 25: 1.04, 30: 1, 35: 0.96, 40: 0.91, 45: 0.87, 50: 0.82, 55: 0.76, 60: 0.71 };

/** IEC 60364-5-52 Table B.52.17, single layer, touching. Index = circuits − 1. */
export const GROUPING_FACTORS: Record<Method, number[]> = {
  C: [1, 0.85, 0.79, 0.75, 0.73, 0.72, 0.72, 0.71, 0.7],
  E: [1, 0.88, 0.82, 0.77, 0.75, 0.73, 0.73, 0.72, 0.72],
};
export const MAX_GROUPED = 9;

export const BREAKER_RATINGS = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600];

export const nominalVoltage = (p: Phases) => (p === 3 ? 400 : 230);

export type CalcInput = {
  phases: Phases;
  load: number; // kW or A
  loadUnit: "kW" | "A";
  powerFactor: number; // 0.5–1
  lengthM: number;
  method: Method;
  conductor: Conductor;
  ambientC: number; // one of AMBIENT_FACTORS keys
  grouped: number; // circuits in the group incl. this one, 1–9
  maxVdPct: number; // e.g. 4
};

export type CalcResult =
  | {
      ok: true;
      designCurrent: number; // Ib
      breaker: number; // In
      ambientFactor: number;
      groupingFactor: number;
      requiredTabulated: number; // In / (Ca·Cg)
      size: Size;
      sizeForCurrent: Size;
      capacity: number; // derated Iz of the selected size
      vdVolts: number;
      vdPct: number;
      governedBy: "current" | "voltage-drop";
    }
  | { ok: false; reason: "invalid-input" | "too-large"; designCurrent?: number; breaker?: number };

export function designCurrent(i: Pick<CalcInput, "phases" | "load" | "loadUnit" | "powerFactor">): number {
  if (i.loadUnit === "A") return i.load;
  const v = nominalVoltage(i.phases);
  const watts = i.load * 1000;
  return i.phases === 3 ? watts / (Math.sqrt(3) * v * i.powerFactor) : watts / (v * i.powerFactor);
}

export const nextBreaker = (ib: number) => BREAKER_RATINGS.find((r) => r >= ib) ?? null;

export function tabulatedRating(c: Conductor, phases: Phases, method: Method, s: Size): number | null {
  if (c === "al" && s < AL_MIN_SIZE) return null;
  const cu = CU_RATING[phases][method][SIZES.indexOf(s)];
  return c === "cu" ? cu : Math.floor(cu * AL_FACTOR);
}

/** Voltage drop in volts: 3-phase line-to-line √3·I·L·(R cosφ + X sinφ); 1-phase 2·I·L·(…). */
export function voltageDrop(c: Conductor, s: Size, phases: Phases, current: number, lengthM: number, pf: number): number {
  const sin = Math.sqrt(Math.max(0, 1 - pf * pf));
  const zPerKm = r90(c, s) * pf + reactance(s) * sin;
  const k = phases === 3 ? Math.sqrt(3) : 2;
  return (k * current * lengthM * zPerKm) / 1000;
}

export function validate(i: CalcInput): boolean {
  return (
    (i.phases === 1 || i.phases === 3) &&
    i.load > 0 && i.load < 5000 &&
    i.powerFactor >= 0.5 && i.powerFactor <= 1 &&
    i.lengthM > 0 && i.lengthM <= 2000 &&
    AMBIENT_FACTORS[i.ambientC] !== undefined &&
    Number.isInteger(i.grouped) && i.grouped >= 1 && i.grouped <= MAX_GROUPED &&
    i.maxVdPct > 0 && i.maxVdPct <= 10
  );
}

export function sizeCable(i: CalcInput): CalcResult {
  if (!validate(i)) return { ok: false, reason: "invalid-input" };
  const ib = designCurrent(i);
  const breaker = nextBreaker(ib);
  if (breaker === null) return { ok: false, reason: "too-large", designCurrent: ib };
  const ca = AMBIENT_FACTORS[i.ambientC];
  const cg = GROUPING_FACTORS[i.method][i.grouped - 1];
  const required = breaker / (ca * cg);
  const vLimit = (nominalVoltage(i.phases) * i.maxVdPct) / 100;

  let sizeForCurrent: Size | null = null;
  for (const s of SIZES) {
    const it = tabulatedRating(i.conductor, i.phases, i.method, s);
    if (it === null || it < required) continue;
    sizeForCurrent ??= s;
    const vd = voltageDrop(i.conductor, s, i.phases, ib, i.lengthM, i.powerFactor);
    if (vd <= vLimit) {
      return {
        ok: true,
        designCurrent: ib,
        breaker,
        ambientFactor: ca,
        groupingFactor: cg,
        requiredTabulated: required,
        size: s,
        sizeForCurrent,
        capacity: it * ca * cg,
        vdVolts: vd,
        vdPct: (vd / nominalVoltage(i.phases)) * 100,
        governedBy: s === sizeForCurrent ? "current" : "voltage-drop",
      };
    }
  }
  return { ok: false, reason: "too-large", designCurrent: ib, breaker };
}

/** Rows for the indicative quick table on the cables hub (copper, three-phase). */
export const quickTableRows = () =>
  SIZES.map((s, idx) => [String(s), String(CU_RATING[3].C[idx]), String(CU_RATING[3].E[idx])]);
