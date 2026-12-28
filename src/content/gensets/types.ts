/**
 * ATA diesel generating set range (owner-approved ATA model codes). Ratings are at 0.8 pf, 400/230 V,
 * 3-phase, 1500 rpm / 50 Hz unless `hz` is 60. `null` means the figure is given on request.
 * ATA supplies and integrates these sets; engines and alternators are made by the brands named.
 */

export type EngineFamily = "cummins" | "perkins" | "lister-petter" | "baudouin" | "kubota";

export type Aspiration = "na" | "turbo" | "turbo-ac" | "turbo-aa" | "twin-turbo-aa" | "turbo-water";

export type Dim = {
  /** mm */
  l?: number;
  w?: number;
  h?: number;
  /** base fuel tank, litres */
  tankL?: number | null;
  kg: number | null;
  /** containerised build instead of a canopy */
  container?: string;
};

export type Rating = { kva: number; kw: number };

/** 60 Hz / 1800 rpm rating where the engine maker publishes one. */
export type Rating60 = { prime: Rating; standby: Rating; volts: string | null };

export type Genset = {
  slug: string;
  code: string;
  family: EngineFamily;
  prime: Rating;
  standby: Rating;
  /** frequency of the main rating */
  hz: 50 | 60;
  engine: {
    model: string;
    cylinders: number | null;
    layout: "inline" | "V" | null;
    displacementL: number | null;
    boreStrokeMm: string | null;
    aspiration: Aspiration | null;
    governing: "mechanical" | "electronic" | null;
    cooling: "water" | "air";
  };
  /** Alternator frames offered; both null = brushless alternator, make and frame confirmed on the quotation. */
  alternator: { leroySomer: string | null; stamford: string | null };
  controller: string | null;
  breaker: "ls-mccb" | "ls" | "schneider-acb" | null;
  /** L/h at 50 / 75 / 100 % of prime and at the standby rating */
  fuelLph: { p50: number | null; p75: number; p100: number; standby: number | null } | null;
  coolantL: number | null;
  oilL: number | null;
  /** dB(A) at 7 m, canopy */
  noiseDb: number | null;
  ambientC: number | null;
  open: Dim | null;
  enclosed: Dim | null;
  /** 60 Hz rating, "50-only" when the engine maker rates the engine at 50 Hz only, null when on request */
  hz60: Rating60 | "50-only" | null;
};

/** Extra datasheet rows per model (engine, cooling, lubrication, alternator data, controller). */
export type GensetDetail = {
  groups: { title: string; rows: [string, string][] }[];
  fuel?: { head: string[]; rows: string[][] };
  controllerFeatures?: string[];
};
