import { setRequestLocale } from "next-intl/server";
import { switchgearHub, switchgearTypes } from "@/content/switchgear";
import { assertLocale, metaFor } from "@/lib/meta";
import { renderChild } from "@/lib/topic-pages";

type P = { params: Promise<{ locale: string; type: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return switchgearTypes.map((t) => ({ type: t.slug }));
}

export async function generateMetadata({ params }: P) {
  const { locale, type } = await params;
  return metaFor(locale, `/switchgear/${type}`);
}

export default async function SwitchgearType({ params }: P) {
  const { locale: l, type } = await params;
  const locale = assertLocale(l);
  setRequestLocale(locale);
  return renderChild(locale, { base: "/switchgear", hub: switchgearHub, entries: switchgearTypes, tool: "/tools/panel-rfq-builder", category: "LV switchgear" }, type);
}
