import type { Metadata } from "next";
import { Bot, Mail, MapPin, Phone } from "lucide-react";
import { AiAgentTriggerButton } from "@/components/AiAgentWidget";
import { ContactForm } from "@/components/ContactForm";
import { getLabelMap, getSiteSettings } from "@/lib/data";
import { buildLocaleMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocaleMetadata(locale === "ar" ? "ar" : "en", "/contact", {
    titleEn: "Contact Us & AI Assistant | DigitalCraft",
    titleAr: "اتصل بنا والمساعد الذكي | ديجيتال كرافت",
    descEn:
      "Contact our team for custom websites, mobile apps, or domain registration, or get instant answers from our 24/7 AI Assistant.",
    descAr:
      "تواصل مع فريقنا لتصميم المواقع أو تطبيقات الجوال أو حجز النطاقات أو احصل على إجابات فورية من المساعد الذكي.",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "ar" ? "ar" : "en";
  const isAr = locale === "ar";

  const settings = getSiteSettings();
  const labels = getLabelMap(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">
          {labels["contact.title"]}
        </h1>
        <p className="mt-2.5 text-base text-slate-600">
          {labels["contact.subtitle"]}
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm locale={locale} labels={labels} />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
              >
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {isAr ? settings.ai_agent_name_ar : settings.ai_agent_name_en}
                </h2>
                <p className="text-xs font-bold text-indigo-700">
                  {isAr ? "إجابات فورية 24/7 + حفظ بيانات المتابعة" : "24/7 Instant Answers + Team Follow-Up"}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-700">
              {isAr
                ? "اسأل المساعد الذكي عن الباقات، الأسعار، النطاقات، وطرق الدفع، أو اترك بياناتك ليقوم فريقنا بالمتابعة والرد عليك."
                : "Ask our AI Assistant about packages, pricing, domains, and payment methods, or leave your contact details for our team to follow up."}
            </p>
            <AiAgentTriggerButton
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              <Bot className="h-4 w-4" />
              <span>
                {labels["hero.cta_ai"] ||
                  (isAr ? "تحدث مع المساعد الذكي" : "Ask AI Assistant")}
              </span>
            </AiAgentTriggerButton>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-extrabold text-slate-900">
              {isAr ? "بيانات التواصل المباشر" : "Direct Contact Details"}
            </h2>
            <div className="flex items-start gap-3 text-sm text-slate-700">
              <Phone className="mt-0.5 h-4 w-4 text-indigo-600" />
              <span dir="ltr">{settings.contact_phone}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-700">
              <Mail className="mt-0.5 h-4 w-4 text-indigo-600" />
              <span>{settings.contact_email}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-700">
              <MapPin className="mt-0.5 h-4 w-4 text-indigo-600" />
              <span>
                {isAr ? settings.office_address_ar : settings.office_address_en}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
