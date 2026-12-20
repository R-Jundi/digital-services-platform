import { NextResponse } from "next/server";
import {
  getLabelMap,
  getPaymentMethods,
  getPortfolioSamples,
  getServices,
  getSiteSettings,
} from "@/lib/data";
import type { Locale } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale: Locale = searchParams.get("locale") === "ar" ? "ar" : "en";

  return NextResponse.json({
    locale,
    settings: getSiteSettings(),
    labels: getLabelMap(locale),
    services: getServices({ activeOnly: true }),
    portfolio: getPortfolioSamples(true),
    paymentMethods: getPaymentMethods(true),
  });
}
