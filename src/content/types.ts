import type { Locale } from "@/i18n/routing";

export type L<T = string> = Record<Locale, T>;

export type Faq = { q: string; a: string };

export type Table = { caption: string; head: string[]; rows: string[][]; note?: string };

export type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: Table;
};

export type Meta = { title: string; description: string };

/** One localized long-form page (hub or child). */
export type TopicPage = {
  meta: Meta;
  navLabel: string; // short label for menus, cards and related links
  h1: string;
  intro: string; // answer-first, 1–2 lines
  summary: string; // one line for cards
  sections: Section[];
  rfq?: { heading: string; items: string[] };
  faqs: Faq[];
};

export type Art = "panel" | "sld" | "mcc" | "ats" | "sync" | "capacitor" | "cable" | "armour" | "flex" | "control" | "fire" | "wire" | "db" | "genset" | "breaker" | "building" | "map";

export type TopicEntry = {
  slug: string;
  art: Art;
  brands: string[];
  /** Sibling slugs to cross-link (3). */
  siblings: string[];
  /** Extra related paths outside the family (e.g. product pages an industry needs). */
  related?: string[];
  content: L<TopicPage>;
};

/** A one-off long-form page (components, generators). */
export type Standalone = {
  path: string;
  art: Art;
  brands: string[];
  related: string[];
  content: L<TopicPage>;
};

export type Hub = {
  path: string;
  art: Art;
  content: L<TopicPage>;
};
