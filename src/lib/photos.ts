import type { Locale } from "@/i18n/routing";
import type { EngineFamily, Genset } from "@/content/gensets/types";
import { ENGINE_FAMILIES, GENERATORS_PATH } from "@/lib/gensets";

/*
 * Product images (public/images/products/): the owner's own renders, re-branded ATA, approved for this site.
 * They illustrate a type of set or panel, not a specific delivered unit, so every use carries `photoNote`.
 * Page heroes pick theirs by path (TopicView); model pages by family, size and build (ModelView).
 */
export type Photo = { src: string; w: number; h: number; alt: Record<Locale, string> };

export const photoNote: Record<Locale, string> = { en: "Illustrative image", ar: "صورة توضيحية" };

const DIR = "/images/products";
const wide = (name: string, en: string, ar: string): Photo => ({ src: `${DIR}/${name}.jpg`, w: 1376, h: 768, alt: { en, ar } });
const brandOf = (k: EngineFamily) => ENGINE_FAMILIES.find((f) => f.key === k)!.brand;

const canopy = (k: EngineFamily) =>
  wide(`genset-canopy-${k}`, `Diesel generating set with a ${brandOf(k)} engine in a sound-attenuated canopy`, `مجموعة توليد ديزل بمحرك ${brandOf(k)} داخل كابينة عازلة للصوت`);
const LARGE: EngineFamily[] = ["cummins", "perkins", "baudouin"];
const large = (k: EngineFamily) =>
  wide(`genset-large-${k}`, `Large diesel generating set with a ${brandOf(k)} engine in a silent canopy`, `مجموعة توليد ديزل كبيرة بمحرك ${brandOf(k)} داخل كابينة صامتة`);
const container = (k: EngineFamily) =>
  wide(`genset-container-${k}`, `Containerised diesel generating set with a ${brandOf(k)} engine`, `مجموعة توليد ديزل داخل حاوية بمحرك ${brandOf(k)}`);

const PANELS: Record<string, Photo> = {
  "ats-panels": wide("panel-ats-large", "Automatic transfer switch (ATS) panel", "لوحة تبديل تلقائي (ATS)"),
  "amf-panels": wide("panel-amf", "Automatic mains failure (AMF) panel with generator controller", "لوحة AMF لانقطاع التيار مع وحدة تحكم المولّد"),
  "synchronizing-panels": wide("panel-sync", "Generator synchronizing panel", "لوحة تزامن المولدات"),
  mdb: wide("panel-mdb", "Main distribution board (MDB) line-up", "صف لوحات توزيع رئيسية (MDB)"),
  smdb: wide("panel-lv-switchboard", "Low-voltage sub-main distribution switchboard", "لوحة توزيع فرعية رئيسية للجهد المنخفض"),
  mcc: wide("panel-mcc-vfd", "Motor control centre (MCC) with variable-speed drives", "مركز تحكم بالمحركات (MCC) مع محولات سرعة"),
  "control-panels": wide("panel-plc", "PLC control panel", "لوحة تحكم PLC"),
  "capacitor-banks-apfc": wide("panel-capacitor", "Automatic power factor correction (APFC) capacitor bank", "بنك مكثفات لتصحيح معامل القدرة تلقائياً (APFC)"),
};

const BY_PATH: Record<string, Photo> = {
  [GENERATORS_PATH]: wide("genset-canopy", "ATA diesel generating set in a sound-attenuated canopy", "مجموعة توليد ديزل من ATA داخل كابينة عازلة للصوت"),
  ...Object.fromEntries(ENGINE_FAMILIES.map((f) => [`${GENERATORS_PATH}/${f.key}`, canopy(f.key)])),
  "/switchgear": PANELS.mdb,
  ...Object.fromEntries(Object.entries(PANELS).map(([slug, p]) => [`/switchgear/${slug}`, p])),
};

/** The hero image for a page, if it has one (other pages keep their line drawing). */
export const photoFor = (path: string): Photo | undefined => BY_PATH[path];

/** A model's image: its family's container build, large canopy (≥ 250 kVA prime) or canopy. */
export function modelPhoto(g: Genset): Photo {
  if (g.enclosed?.container) {
    return LARGE.includes(g.family)
      ? container(g.family)
      : { src: `${DIR}/genset-container-xl.jpg`, w: 1152, h: 928, alt: { en: "Containerised diesel generating set", ar: "مجموعة توليد ديزل داخل حاوية" } };
  }
  return g.prime.kva >= 250 && LARGE.includes(g.family) ? large(g.family) : canopy(g.family);
}
