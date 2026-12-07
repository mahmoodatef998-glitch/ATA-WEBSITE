import { setRequestLocale } from "next-intl/server";
import { cablesHub, cableTypes } from "@/content/cables";
import { assertLocale, metaFor } from "@/lib/meta";
import { renderChild } from "@/lib/topic-pages";

type P = { params: Promise<{ locale: string; type: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return cableTypes.map((t) => ({ type: t.slug }));
}

export async function generateMetadata({ params }: P) {
  const { locale, type } = await params;
  return metaFor(locale, `/cables/${type}`);
}

export default async function CableType({ params }: P) {
  const { locale: l, type } = await params;
  const locale = assertLocale(l);
  setRequestLocale(locale);
  return renderChild(locale, { base: "/cables", hub: cablesHub, entries: cableTypes, tool: "/tools/cable-size-calculator", category: "LV cables" }, type);
}
