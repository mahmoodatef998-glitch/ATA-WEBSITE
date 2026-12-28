import type { TopicEntry } from "../types";
import { schneiderElectric } from "./schneider-electric";
import { abb } from "./abb";
import { eaton } from "./eaton";
import { ls } from "./ls";
import { legrand } from "./legrand";
import { ekf } from "./ekf";
import { rrKabel } from "./rr-kabel";
import { stamford } from "./stamford";
import { leroySomer } from "./leroy-somer";

export { brandsHub } from "./hub";

/**
 * One page per brand in `site.brands`; slugs and `brands[0]` must match that list (see test). Engine brands
 * (Cummins, Perkins, Lister Petter, Baudouin, Kubota) have their page in the generators family instead.
 */
export const brandPages: TopicEntry[] = [
  schneiderElectric,
  abb,
  eaton,
  ls,
  legrand,
  ekf,
  rrKabel,
  stamford,
  leroySomer,
];
