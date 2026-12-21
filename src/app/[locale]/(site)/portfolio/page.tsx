import type { Metadata } from "next";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import {
  getLabelDisplayMap,
  getLabelMap,
  getPortfolioSamples,
  labelLineClass,
} from "@/lib/data";
import { buildLocaleMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocaleMetadata(locale === "ar" ? "ar" : "en", "/portfolio", {
    titleEn: "Sample Websites & Mobile App Showcase | DigitalCraft",
    titleAr: "نماذج مواقع إلكترونية وتطبيقات جوال | ديجيتال كرافت",
    descEn:
      "Explore interactive bilingual website & mobile app samples across real estate, e-commerce, restaurants, healthcare, and SaaS.",
    descAr:
      "استعرض نماذج تفاعلية لمواقع وتطبيقات في العقارات والتجارة الإلكترونية والمطاعم والعيادات والأنظمة السحابية.",
  });
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "ar" ? "ar" : "en";
  const labels = getLabelMap(locale);
  const labelDisplay = getLabelDisplayMap();
  const items = getPortfolioSamples(true);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          {labels["portfolio.section_badge"]}
        </span>
        <h1
          className={`mt-3 text-3xl font-black text-slate-900 sm:text-4xl ${labelLineClass(
            labelDisplay["portfolio.section_title"]
          )}`}
        >
          {labels["portfolio.section_title"]}
        </h1>
        <p
          className={`mt-3 text-base text-slate-600 ${labelLineClass(
            labelDisplay["portfolio.section_subtitle"]
          )}`}
        >
          {labels["portfolio.section_subtitle"]}
        </p>
      </div>

      <div className="mt-10">
        <PortfolioShowcase locale={locale} labels={labels} items={items} />
      </div>
    </div>
  );
}
