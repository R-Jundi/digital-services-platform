import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RealSampleWebsiteView } from "@/components/RealSampleWebsiteView";
import { getLabelMap, getPortfolioSamples } from "@/lib/data";
import { getRealDemoData } from "@/lib/demo-sites";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const isAr = raw === "ar";
  const items = getPortfolioSamples(false);
  const item = items.find((i) => i.slug === slug);
  if (!item) return { title: "Demo Website" };
  const demo = getRealDemoData(item.slug, item.title_en, item.title_ar);
  return {
    title: `${isAr ? demo.brandAr : demo.brandEn} | ${isAr ? item.client_industry_ar : item.client_industry_en}`,
    description: isAr ? item.summary_ar : item.summary_en,
  };
}

export default async function DemoSitePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = raw === "ar" ? "ar" : "en";
  const labels = getLabelMap(locale);
  const items = getPortfolioSamples(false);
  const item = items.find((i) => i.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <RealSampleWebsiteView
        item={item}
        locale={locale}
        disclaimerText={labels["disclaimer.portfolio"]}
        standalone
      />
    </div>
  );
}
