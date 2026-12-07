import type { Locale } from "@/i18n/routing";
import { switchgearTypes } from "@/content/switchgear";
import { cableTypes } from "@/content/cables";

export type NavLink = { href: string; label: string };

export const switchgearLinks = (l: Locale): NavLink[] =>
  switchgearTypes.map((t) => ({ href: `/switchgear/${t.slug}`, label: t.content[l].navLabel }));

export const cableLinks = (l: Locale): NavLink[] =>
  cableTypes.map((t) => ({ href: `/cables/${t.slug}`, label: t.content[l].navLabel }));

/** Menu label of a hub or child page, from its content file (keeps related links in sync with copy). */
export function topicLabel(path: string, l: Locale): string {
  const [, base, slug] = path.split("/");
  const list = base === "switchgear" ? switchgearTypes : base === "cables" ? cableTypes : [];
  const e = list.find((t) => t.slug === slug);
  if (!e) throw new Error(`Unknown topic path ${path}`);
  return e.content[l].navLabel;
}
