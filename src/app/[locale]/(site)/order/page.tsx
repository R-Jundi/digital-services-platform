import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderForm } from "@/components/OrderForm";
import { getLabelMap, getPaymentMethods, getServices } from "@/lib/data";
import { buildLocaleMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocaleMetadata(locale === "ar" ? "ar" : "en", "/order", {
    titleEn: "Order Website, Mobile App or Domain | DigitalCraft",
    titleAr: "اطلب موقعك أو تطبيقك أو نطاقك | ديجيتال كرافت",
    descEn:
      "Submit your order and pay via PayPal, Visa/Credit Card, CliQ, Bank Transfer, or eFAWATEERcom.",
    descAr:
      "قدّم طلبك وادفع عبر PayPal أو Visa أو CliQ أو التحويل البنكي أو eFAWATEERcom.",
  });
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "ar" ? "ar" : "en";
  const labels = getLabelMap(locale);
  const services = getServices({ activeOnly: true });
  const paymentMethods = getPaymentMethods(true);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">
          {labels["checkout.title"]}
        </h1>
        <p className="mt-2.5 text-base text-slate-600">
          {labels["checkout.subtitle"]}
        </p>
      </div>

      <div className="mt-10">
        <Suspense fallback={<div className="py-12 text-sm text-slate-500">Loading...</div>}>
          <OrderForm
            locale={locale}
            labels={labels}
            services={services}
            paymentMethods={paymentMethods}
          />
        </Suspense>
      </div>
    </div>
  );
}
