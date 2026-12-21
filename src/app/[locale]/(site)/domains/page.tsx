import type { Metadata } from "next";
import { DomainChecker } from "@/components/DomainChecker";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { getLabelMap, getServices } from "@/lib/data";
import { buildLocaleMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocaleMetadata(locale === "ar" ? "ar" : "en", "/domains", {
    titleEn: "Buy & Register Domains (.COM, .JO, .AI, .IO) | DigitalCraft",
    titleAr: "شراء وحجز النطاقات (.COM و .JO و .AI) | ديجيتال كرافت",
    descEn:
      "Search domain availability and register .com, .jo, .com.jo, .net, .io, and .ai domains with free DNS setup.",
    descAr:
      "تحقق من توفر النطاق واحجز نطاقات .com و .jo و .com.jo و .ai مع إعداد DNS مجاني.",
  });
}

export default async function DomainsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "ar" ? "ar" : "en";
  const labels = getLabelMap(locale);
  const domainServices = getServices({ activeOnly: true, category: "domain" });

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      <DomainChecker locale={locale} labels={labels} />

      <div>
        <h2 className="text-2xl font-black text-slate-900">
          {locale === "ar" ? "باقات حجز النطاقات" : "Domain Registration Packages"}
        </h2>
        <div className="mt-6">
          <ServiceCatalog
            locale={locale}
            labels={labels}
            services={domainServices}
            initialCategory="domain"
          />
        </div>
      </div>
    </div>
  );
}
