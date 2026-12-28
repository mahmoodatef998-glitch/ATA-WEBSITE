/**
 * Page families (a hub + its children). Single source for routes, menus, labels,
 * related links and JSON-LD. A family added here is built, listed and checked.
 */
import type { Hub, Standalone, TopicEntry } from "./types";
import type { Locale } from "@/i18n/routing";
import { ORG_ID } from "@/lib/seo";
import { switchgearHub, switchgearTypes } from "./switchgear";
import { cablesHub, cableTypes } from "./cables";
import { industriesHub, industries } from "./industries";
import { locationsHub, locations } from "./locations";
import { brandsHub, brandPages } from "./brands";
import { components } from "./components";
import { generatorsHub, engineFamilies } from "./generators";

export type Family = {
  key: "generators" | "switchgear" | "cables" | "industries" | "locations" | "brands";
  hub: Hub;
  entries: TopicEntry[];
  /** Tool every child links to. */
  tool: string;
  /** Product families get a Product ItemList (no offers); others a plain list of pages. */
  product: boolean;
  category: string;
  /** Related links on the hub (≥4 with the tool). */
  hubRelated: string[];
  priority: { hub: number; child: number };
  /** Extra JSON-LD for each child page. */
  childLd?: (e: TopicEntry, locale: Locale) => object[];
};

/** Order = order of hubs in menus and lists: generators and switchgear lead, cables follow. */
export const families: Family[] = [
  {
    key: "generators",
    hub: generatorsHub,
    entries: engineFamilies,
    tool: "/request-quote",
    product: true,
    category: "Diesel generating sets",
    hubRelated: ["/switchgear/ats-panels", "/switchgear/amf-panels", "/switchgear/synchronizing-panels", "/switchgear/mdb", "/request-quote", "/contact"],
    priority: { hub: 0.95, child: 0.9 },
  },
  {
    key: "switchgear",
    hub: switchgearHub,
    entries: switchgearTypes,
    tool: "/tools/panel-rfq-builder",
    product: true,
    category: "LV switchgear",
    hubRelated: ["/tools/panel-rfq-builder", "/generators", "/request-quote", "/components", "/cables", "/industries", "/contact"],
    priority: { hub: 0.9, child: 0.8 },
  },
  {
    key: "cables",
    hub: cablesHub,
    entries: cableTypes,
    tool: "/tools/cable-size-calculator",
    product: true,
    category: "Electrical cables",
    hubRelated: ["/tools/cable-size-calculator", "/request-quote", "/switchgear", "/brands/rr-kabel", "/industries", "/contact"],
    priority: { hub: 0.9, child: 0.8 },
  },
  {
    key: "industries",
    hub: industriesHub,
    entries: industries,
    tool: "/tools/panel-rfq-builder",
    product: false,
    category: "Industries",
    hubRelated: ["/switchgear", "/cables", "/generators", "/locations", "/request-quote"],
    priority: { hub: 0.7, child: 0.6 },
  },
  {
    key: "locations",
    hub: locationsHub,
    entries: locations,
    tool: "/tools/cable-size-calculator",
    product: false,
    category: "Service areas",
    hubRelated: ["/switchgear", "/cables", "/generators", "/industries", "/contact"],
    priority: { hub: 0.7, child: 0.7 },
    // Same @id as the site-wide business node, so search engines merge it: one business, this city served.
    // No branch address: the only address is SAIF Zone.
    childLd: (e) => [
      {
        "@context": "https://schema.org",
        "@type": ["Organization", "LocalBusiness", "WholesaleStore"],
        "@id": ORG_ID,
        areaServed: { "@type": "City", name: e.content.en.navLabel, containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      },
    ],
  },
  {
    key: "brands",
    hub: brandsHub,
    entries: brandPages,
    tool: "/tools/panel-rfq-builder",
    product: false,
    category: "Brands",
    hubRelated: ["/generators", "/generators/cummins", "/generators/perkins", "/components", "/switchgear", "/cables", "/request-quote"],
    priority: { hub: 0.6, child: 0.5 },
  },
];

export const standalones: Standalone[] = [components];

export const familyByKey = (k: Family["key"]) => families.find((f) => f.key === k)!;
