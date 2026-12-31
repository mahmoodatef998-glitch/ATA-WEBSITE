import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { familyByKey } from "@/content/families";
import { assertLocale, metaFor } from "@/lib/meta";
import { renderChild } from "@/lib/topic-pages";
import { ModelTable } from "@/components/gensets/ModelTable";
import { RangeVisual } from "@/components/gensets/RangeVisual";
import { ENGINE_FAMILIES, GENERATORS_PATH, familyInfo, familyModels, isEngineFamily } from "@/lib/gensets";

type P = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ENGINE_FAMILIES.map((f) => ({ slug: f.key }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  return metaFor(locale, `${GENERATORS_PATH}/${slug}`);
}

/** Engine-family page: the family's sets in 3D in the hero, the long-form page, then every model of the family. */
export default async function EngineFamilyPage({ params }: P) {
  const { locale: l, slug } = await params;
  const locale = assertLocale(l);
  if (!isEngineFamily(slug)) notFound();
  setRequestLocale(locale);
  const { letter } = familyInfo(slug);
  const caption = locale === "en" ? `All ATA-${letter} models` : `جميع طرازات ATA-${letter}`;
  return renderChild(
    locale,
    familyByKey("generators"),
    slug,
    <ModelTable locale={locale} models={familyModels(slug)} caption={caption} />,
    <RangeVisual locale={locale} family={slug} />,
  );
}
