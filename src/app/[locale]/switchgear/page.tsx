import { setRequestLocale } from "next-intl/server";
import { switchgearHub, switchgearTypes } from "@/content/switchgear";
import { assertLocale, metaFor } from "@/lib/meta";
import { renderHub } from "@/lib/topic-pages";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P) {
  return metaFor((await params).locale, "/switchgear");
}

export default async function SwitchgearHub({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  return renderHub(locale, { base: "/switchgear", hub: switchgearHub, entries: switchgearTypes, tool: "/tools/panel-rfq-builder", category: "LV switchgear" });
}
