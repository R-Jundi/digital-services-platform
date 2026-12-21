import type { Metadata } from "next";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import {
  getLabelDisplayMap,
  getLabelMap,
  getServices,
  getSiteSettings,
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
  return buildLocaleMetadata(locale === "ar" ? "ar" : "en", "/services", {
    titleEn: "Websites, Mobile Apps & Domain Packages | DigitalCraft",
    titleAr: "باقات تصميم المواقع، تطبيقات الجوال والنطاقات | ديجيتال كرافت",
    descEn:
      "Compare transparent packages for high-SEO websites, iOS & Android mobile apps, and .com/.jo domains.",
    descAr:
      "قارن باقات تصميم المواقع المتصدرة لمحركات البحث وتطبيقات الجوال وحجز نطاقات .com و .jo.",
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "ar" ? "ar" : "en";
  const labels = getLabelMap(locale);
  const labelDisplay = getLabelDisplayMap();
  const services = getServices({ activeOnly: true });
  const settings = getSiteSettings();
  const discountPct = Number(settings.pricing_discount_percent) || 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          {labels["services.section_badge"]}
        </span>
        <h1
          className={`mt-3 text-3xl font-black text-slate-900 sm:text-4xl ${labelLineClass(
            labelDisplay["services.section_title"]
          )}`}
        >
          {labels["services.section_title"]}
        </h1>
        <p
          className={`mt-3 text-base text-slate-600 ${labelLineClass(
            labelDisplay["services.section_subtitle"]
          )}`}
        >
          {labels["services.section_subtitle"]}
        </p>
      </div>

      <div className="mt-10">
        <ServiceCatalog
          locale={locale}
          labels={labels}
          services={services}
          defaultCurrency={settings.default_currency}
          discountPercent={discountPct}
        />
      </div>
    </div>
  );
}
