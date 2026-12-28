import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { assertLocale, metaFor } from "@/lib/meta";
import { ModelView } from "@/components/gensets/ModelView";
import { GENERATORS_PATH, gensetBySlug, gensets } from "@/lib/gensets";

type P = { params: Promise<{ locale: string; slug: string; model: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => gensets.map((g) => ({ slug: g.family, model: g.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug, model } = await params;
  return metaFor(locale, `${GENERATORS_PATH}/${slug}/${model}`);
}

export default async function GensetModelPage({ params }: P) {
  const { locale: l, slug, model } = await params;
  const locale = assertLocale(l);
  const g = gensetBySlug(model);
  if (!g || g.family !== slug) notFound();
  setRequestLocale(locale);
  return <ModelView locale={locale} g={g} />;
}
