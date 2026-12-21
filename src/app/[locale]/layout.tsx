import { notFound } from "next/navigation";
import { AiAgentWidget } from "@/components/AiAgentWidget";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getLabelMap, getPaymentMethods, getSiteSettings } from "@/lib/data";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (rawLocale !== "en" && rawLocale !== "ar") {
    notFound();
  }
  const locale: Locale = rawLocale;
  const isAr = locale === "ar";

  const settings = getSiteSettings();
  const labels = getLabelMap(locale);
  const paymentMethods = getPaymentMethods(true);
  const promoText = isAr ? settings.pricing_promo_ar : settings.pricing_promo_en;
  const discountPct = Number(settings.pricing_discount_percent) || 0;

  const themeVars = {
    "--brand-primary": settings.theme_primary || "#6366f1",
    "--brand-accent": settings.theme_accent || "#10b981",
    "--hero-from": settings.theme_hero_from || "#020617",
    "--hero-to": settings.theme_hero_to || "#1e1b4b",
  } as React.CSSProperties;

  const surfaceMode = settings.theme_mode || "obsidian";
  const layoutWidth = settings.layout_width || "wide";
  const lineMode = settings.layout_line_mode || "single";
  const cardView = settings.layout_card_view || "grid_3";

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      lang={locale}
      data-surface={surfaceMode}
      data-layout-width={layoutWidth}
      data-line-mode={lineMode}
      data-card-view={cardView}
      style={themeVars}
      className={`site-shell flex min-h-screen flex-col ${isAr ? "font-arabic" : "font-latin"}`}
    >
      {(promoText || discountPct > 0) && (
        <div
          className="px-4 py-2 text-center text-xs font-bold text-white"
          style={{ backgroundColor: "var(--brand-primary)" }}
        >
          {promoText ||
            (isAr
              ? `عرض خاص: خصم ${discountPct}% على جميع الباقات لفترة محدودة!`
              : `Special Offer: ${discountPct}% off all packages for a limited time!`)}
        </div>
      )}
      <Navbar locale={locale} labels={labels} />
      <main className="flex-1">{children}</main>
      <Footer
        locale={locale}
        labels={labels}
        settings={settings}
        paymentMethods={paymentMethods}
      />
      <AiAgentWidget
        locale={locale}
        agentName={isAr ? settings.ai_agent_name_ar : settings.ai_agent_name_en}
        welcomeMessage={isAr ? settings.ai_welcome_ar : settings.ai_welcome_en}
        buttonLabel={
          labels["ai.tooltip"] ||
          (isAr ? "تحدث مع المساعد الذكي" : "Ask AI Assistant")
        }
      />
    </div>
  );
}
