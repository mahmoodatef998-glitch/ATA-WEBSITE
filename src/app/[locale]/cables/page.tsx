import { setRequestLocale } from "next-intl/server";
import { cablesHub, cableTypes } from "@/content/cables";
import { assertLocale, metaFor } from "@/lib/meta";
import { renderHub } from "@/lib/topic-pages";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P) {
  return metaFor((await params).locale, "/cables");
}

export default async function CablesHub({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  return renderHub(locale, { base: "/cables", hub: cablesHub, entries: cableTypes, tool: "/tools/cable-size-calculator", category: "LV cables" });
}
