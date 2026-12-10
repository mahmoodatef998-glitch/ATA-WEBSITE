import type { TopicEntry } from "../types";
import { schneiderElectric } from "./schneider-electric";
import { abb } from "./abb";
import { eaton } from "./eaton";
import { ls } from "./ls";
import { legrand } from "./legrand";
import { ekf } from "./ekf";
import { rrKabel } from "./rr-kabel";
import { cummins } from "./cummins";
import { perkins } from "./perkins";
import { kubota } from "./kubota";
import { baudouin } from "./baudouin";
import { stamford } from "./stamford";
import { leroySomer } from "./leroy-somer";

export { brandsHub } from "./hub";

/** One page per brand in `site.brands`; slugs and `brands[0]` must match that list (see test). */
export const brandPages: TopicEntry[] = [
  schneiderElectric,
  abb,
  eaton,
  ls,
  legrand,
  ekf,
  rrKabel,
  cummins,
  perkins,
  kubota,
  baudouin,
  stamford,
  leroySomer,
];
