import type { TopicEntry } from "../types";
import { mdb } from "./mdb";
import { smdb } from "./smdb";
import { distributionBoards } from "./distribution-boards";
import { mcc } from "./mcc";
import { controlPanels } from "./control-panels";
import { atsPanels } from "./ats-panels";
import { amfPanels } from "./amf-panels";
import { synchronizingPanels } from "./synchronizing-panels";
import { capacitorBanks } from "./capacitor-banks-apfc";

export { switchgearHub } from "./hub";

/** Order = order on the hub page and in menus. MV/RMU is added only once site.scope.mvSwitchgear is true. */
export const switchgearTypes: TopicEntry[] = [
  // Generator-side panels lead (site focus: generators + their switchgear), then distribution.
  atsPanels,
  amfPanels,
  synchronizingPanels,
  mdb,
  smdb,
  distributionBoards,
  mcc,
  controlPanels,
  capacitorBanks,
];
