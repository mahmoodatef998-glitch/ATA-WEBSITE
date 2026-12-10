import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { assertLocale, metaFor } from "@/lib/meta";
import { privacy } from "@/content/static";
import { LegalPage } from "@/components/blocks/LegalPage";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, "/privacy");
}

export default async function Privacy({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  return <LegalPage locale={locale} path="/privacy" page={privacy[locale]} />;
}
