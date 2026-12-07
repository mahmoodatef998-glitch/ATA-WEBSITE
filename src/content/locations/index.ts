import type { TopicEntry } from "../types";
import { sharjah } from "./sharjah";
import { dubai } from "./dubai";
import { abuDhabi } from "./abu-dhabi";
import { ajman } from "./ajman";
import { rasAlKhaimah } from "./ras-al-khaimah";
import { ummAlQuwain } from "./umm-al-quwain";
import { fujairah } from "./fujairah";
import { alAin } from "./al-ain";

export { locationsHub } from "./hub";

export const locations: TopicEntry[] = [sharjah, dubai, abuDhabi, ajman, rasAlKhaimah, ummAlQuwain, fujairah, alAin];
