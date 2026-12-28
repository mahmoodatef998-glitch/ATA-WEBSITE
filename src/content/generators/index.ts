import type { Hub, L, TopicEntry, TopicPage } from "../types";
import type { Locale } from "@/i18n/routing";
import type { EngineFamily } from "@/lib/gensets";
import { generatorsHub as hubBase } from "./hub";
import { cummins } from "./cummins";
import { perkins } from "./perkins";
import { listerPetter } from "./lister-petter";
import { baudouin } from "./baudouin";
import { kubota } from "./kubota";
import { familyRangeSection, hubRangeSection } from "./range";

const withSection = (content: L<TopicPage>, section: (l: Locale) => TopicPage["sections"][number]): L<TopicPage> => ({
  en: { ...content.en, sections: [section("en"), ...content.en.sections] },
  ar: { ...content.ar, sections: [section("ar"), ...content.ar.sections] },
});

/** Each engine-family page opens with its range table, built from the model data. */
const withRange = (e: TopicEntry): TopicEntry => ({ ...e, content: withSection(e.content, (l) => familyRangeSection(e.slug as EngineFamily, l)) });

export const generatorsHub: Hub = { ...hubBase, content: withSection(hubBase.content, hubRangeSection) };

/** Order = ENGINE_FAMILIES in src/lib/gensets.ts (slug = engine family key). */
export const engineFamilies: TopicEntry[] = [cummins, perkins, listerPetter, baudouin, kubota].map(withRange);
