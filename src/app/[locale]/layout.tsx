import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppChatWidget } from "@/components/WhatsAppChatWidget";
import {
  buildWhatsAppUrl,
  getLabelMap,
  getPaymentMethods,
  getSiteSettings,
} from "@/lib/data";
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
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    isAr
      ? settings.whatsapp_default_message_ar
      : settings.whatsapp_default_message_en
  );

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      lang={locale}
      className={`flex min-h-screen flex-col ${isAr ? "font-arabic" : "font-latin"}`}
    >
      <Navbar locale={locale} labels={labels} whatsappUrl={whatsappUrl} />
      <main className="flex-1">{children}</main>
      <Footer
        locale={locale}
        labels={labels}
        settings={settings}
        paymentMethods={paymentMethods}
        whatsappUrl={whatsappUrl}
      />
      <WhatsAppChatWidget
        locale={locale}
        brandName={labels["brand.name"] || "DigitalCraft"}
        whatsappNumber={settings.whatsapp_number}
        whatsappBaseUrl={buildWhatsAppUrl(settings.whatsapp_number)}
        welcomeMessage={
          isAr
            ? settings.whatsapp_default_message_ar
            : settings.whatsapp_default_message_en
        }
        buttonLabel={labels["whatsapp.tooltip"] || "Chat on WhatsApp"}
      />
    </div>
  );
}
