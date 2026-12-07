import type { TopicEntry } from "../types";
import { lvPowerCables } from "./lv-power-cables";
import { armouredCables } from "./armoured-cables";
import { flexibleCables } from "./flexible-cables";
import { controlCables } from "./control-instrumentation-cables";
import { fireCables } from "./fire-resistant-lszh-cables";
import { buildingWires } from "./building-wires";

export { cablesHub } from "./hub";

export const cableTypes: TopicEntry[] = [lvPowerCables, armouredCables, flexibleCables, controlCables, fireCables, buildingWires];
