import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { components } from "@/content/components";
import { assertLocale, metaFor } from "@/lib/meta";
import { renderStandalone } from "@/lib/topic-pages";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, components.path);
}

export default async function ComponentsPage({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  return renderStandalone(locale, components);
}
