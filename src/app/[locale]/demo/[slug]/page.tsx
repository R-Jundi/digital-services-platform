import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { RealSampleWebsiteView } from "@/components/RealSampleWebsiteView";
import { getLabelMap, getPortfolioSamples } from "@/lib/data";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function DemoSitePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = raw === "ar" ? "ar" : "en";
  const isAr = locale === "ar";
  const labels = getLabelMap(locale);
  const items = getPortfolioSamples(false);
  const item = items.find((i) => i.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Top Demo Banner Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-2.5 text-xs text-slate-300 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href={`/${locale}/portfolio`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 font-bold text-white hover:bg-slate-800"
          >
            <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? "rotate-180" : ""}`} />
            <span>{isAr ? "العودة لمعرض الأعمال" : "Back to Showcase"}</span>
          </Link>
          <span className="hidden text-slate-400 sm:inline">
            {isAr ? "معاينة موقع نموذجي حي:" : "Live Sample Website Preview:"}{" "}
            <strong className="text-white">
              {isAr ? item.title_ar : item.title_en}
            </strong>
          </span>
        </div>

        <Link
          href={`/${locale}/order?sample=${encodeURIComponent(item.slug)}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 font-bold text-white hover:bg-indigo-500"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{isAr ? "اطلب هذا الموقع الآن" : "Order This Website"}</span>
        </Link>
      </div>

      <RealSampleWebsiteView
        item={item}
        locale={locale}
        disclaimerText={labels["disclaimer.portfolio"]}
      />
    </div>
  );
}
