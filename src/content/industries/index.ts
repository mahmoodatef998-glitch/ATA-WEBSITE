import type { TopicEntry } from "../types";
import { contractorsMep } from "./contractors-mep";
import { buildingsTowers } from "./buildings-towers";
import { factories } from "./factories";
import { hospitals } from "./hospitals";
import { dataCentresTelecom } from "./data-centres-telecom";
import { hospitality } from "./hospitality";
import { oilGasSupport } from "./oil-gas-support";
import { solarEpc } from "./solar-epc";

export { industriesHub } from "./hub";

export const industries: TopicEntry[] = [
  contractorsMep,
  buildingsTowers,
  factories,
  hospitals,
  dataCentresTelecom,
  hospitality,
  oilGasSupport,
  solarEpc,
];
