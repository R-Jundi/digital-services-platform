import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  CreditCard,
  Globe,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { AiAgentTriggerButton } from "@/components/AiAgentWidget";
import { DomainChecker } from "@/components/DomainChecker";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import {
  getLabelDisplayMap,
  getLabelMap,
  getPaymentMethods,
  getPortfolioSamples,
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
  return buildLocaleMetadata(locale === "ar" ? "ar" : "en", "/");
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "ar" ? "ar" : "en";
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const settings = getSiteSettings();
  const labels = getLabelMap(locale);
  const labelDisplay = getLabelDisplayMap();
  const services = getServices({ activeOnly: true });
  const portfolio = getPortfolioSamples(true);
  const paymentMethods = getPaymentMethods(true);
  const discountPct = Number(settings.pricing_discount_percent) || 0;

  const baseUrl = settings.seo_site_url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: labels["brand.name"] || "DigitalCraft",
        url: `${baseUrl}/${locale}`,
        email: settings.contact_email,
        telephone: settings.contact_phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: isAr ? settings.office_address_ar : settings.office_address_en,
        },
      },
      {
        "@type": "WebSite",
        name: labels["brand.name"] || "DigitalCraft",
        url: `${baseUrl}/${locale}`,
        inLanguage: locale,
      },
      {
        "@type": "OfferCatalog",
        name: isAr ? "خدمات المواقع وتطبيقات الجوال والنطاقات" : "Websites, Mobile Apps & Domains Catalog",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          name: isAr ? s.title_ar : s.title_en,
          description: isAr ? s.short_desc_ar : s.short_desc_en,
          priceCurrency: "USD",
          price: s.price_usd,
          url: `${baseUrl}/${locale}/order?service=${encodeURIComponent(s.slug)}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(to bottom, var(--hero-from, #020617), var(--hero-to, #1e1b4b))",
        }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#6366f1,transparent_45%),radial-gradient(circle_at_bottom_left,#10b981,transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-4 py-1.5 text-xs font-bold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
              {labels["hero.badge"]}
            </span>

            <h1
              className={`mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.15] ${labelLineClass(
                labelDisplay["hero.title"]
              )}`}
            >
              {labels["hero.title"]}
            </h1>

            <p
              className={`mx-auto mt-6 text-base leading-relaxed text-slate-300 sm:text-lg ${labelLineClass(
                labelDisplay["hero.subtitle"]
              )}`}
            >
              {labels["hero.subtitle"]}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={`/${locale}/services`}
                style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:opacity-90"
              >
                <span>{labels["hero.cta_primary"]}</span>
                <ArrowIcon className="h-4 w-4" />
              </Link>
              <Link
                href={`/${locale}/portfolio`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <span>{labels["hero.cta_secondary"]}</span>
              </Link>
              <AiAgentTriggerButton
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
              >
                <Bot className="h-4 w-4" />
                <span>
                  {labels["hero.cta_ai"] ||
                    (isAr ? "تحدث مع المساعد الذكي" : "Ask AI Assistant")}
                </span>
              </AiAgentTriggerButton>
            </div>
          </div>

          {/* Key Stats */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { v: labels["stats.projects_value"], l: labels["stats.projects_label"] },
              { v: labels["stats.seo_value"], l: labels["stats.seo_label"] },
              { v: labels["stats.delivery_value"], l: labels["stats.delivery_label"] },
              { v: labels["stats.support_value"], l: labels["stats.support_label"] },
            ].map((st, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xs"
              >
                <div className="text-2xl font-black text-white sm:text-3xl">
                  {st.v}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-300">
                  {st.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Checker Section */}
      <section className="mx-auto -mt-10 max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        <DomainChecker locale={locale} labels={labels} compact />
      </section>

      {/* High-SEO Pillar Strip */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Search,
              title: isAr ? "هندسة SEO لتصدر جوجل" : "Engineered for #1 Google SEO",
              desc: isAr
                ? "بنية SSR سريعة، وسوم hreflang ثنائية اللغة، خريطة موقع XML، وبيانات منظمة JSON-LD لكل صفحة."
                : "Server-rendered pages, bilingual hreflang tags, dynamic sitemaps, and JSON-LD schema out of the box.",
            },
            {
              icon: Smartphone,
              title: isAr ? "مواقع وتطبيقات متكاملة" : "Websites, Apps & Domains Under One Roof",
              desc: isAr
                ? "نربط موقعك وتطبيقك على iOS و Android ونطاقك الرسمي (.com / .jo) بلوحة تحكم واحدة."
                : "Launch your bilingual website, iOS/Android mobile app, and .com/.jo domain managed from one place.",
            },
            {
              icon: Zap,
              title: isAr ? "دفع مرن وإطلاق سريع" : "Flexible Local & Global Payments",
              desc: isAr
                ? "ادفع بسهولة عبر PayPal أو Visa أو CliQ أو التحويل البنكي أو eFAWATEERcom مع تتبع فوري."
                : "Checkout smoothly with PayPal, Visa/Mastercard, CliQ, Bank Transfer, or eFAWATEERcom.",
            },
          ].map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-slate-900">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services Section */}
      <section className="border-t border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              {labels["services.section_badge"]}
            </span>
            <h2
              className={`mt-3 text-3xl font-black text-slate-900 sm:text-4xl ${labelLineClass(
                labelDisplay["services.section_title"]
              )}`}
            >
              {labels["services.section_title"]}
            </h2>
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
      </section>

      {/* Sample Websites Marketing Showcase */}
      <section className="border-t border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex-1 min-w-[280px]">
              <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                {labels["portfolio.section_badge"]}
              </span>
              <h2
                className={`mt-3 text-3xl font-black text-slate-900 sm:text-4xl ${labelLineClass(
                  labelDisplay["portfolio.section_title"]
                )}`}
              >
                {labels["portfolio.section_title"]}
              </h2>
              <p
                className={`mt-3 text-base text-slate-600 ${labelLineClass(
                  labelDisplay["portfolio.section_subtitle"]
                )}`}
              >
                {labels["portfolio.section_subtitle"]}
              </p>
            </div>
            <Link
              href={`/${locale}/portfolio`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-indigo-400 hover:text-indigo-700"
            >
              <span>{isAr ? "عرض جميع النماذج" : "View All Samples"}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <PortfolioShowcase
              locale={locale}
              labels={labels}
              items={portfolio}
              limit={6}
            />
          </div>
        </div>
      </section>

      {/* Payment Methods Trust Banner */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 p-8 text-white sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-indigo-200">
                  <CreditCard className="h-3.5 w-3.5" />
                  <span>{isAr ? "طرق الدفع المعتمدة" : "Trusted Payment Options"}</span>
                </div>
                <h2
                  className={`mt-3 text-2xl font-black sm:text-3xl ${labelLineClass(
                    labelDisplay["payments.section_title"]
                  )}`}
                >
                  {labels["payments.section_title"]}
                </h2>
                <p
                  className={`mt-2.5 text-sm leading-relaxed text-slate-300 ${labelLineClass(
                    labelDisplay["payments.section_subtitle"]
                  )}`}
                >
                  {labels["payments.section_subtitle"]}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/${locale}/order`}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
                  >
                    <span>{labels["nav.order_now"]}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </Link>
                  <AiAgentTriggerButton className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20">
                    <Bot className="h-4 w-4" />
                    <span>
                      {labels["hero.cta_ai"] ||
                        (isAr ? "تحدث مع المساعد الذكي" : "Ask AI Assistant")}
                    </span>
                  </AiAgentTriggerButton>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                {paymentMethods.map((pm) => (
                  <div
                    key={pm.code}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <div className="text-sm font-bold text-white">
                        {isAr ? pm.name_ar : pm.name_en}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-300">
                        {isAr ? pm.description_ar : pm.description_en}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
            <Globe className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-3xl font-black text-slate-900">
            {isAr
              ? "جاهز لإطلاق موقعك أو تطبيقك أو حجز نطاقك؟"
              : "Ready to Launch Your Website, Mobile App, or Domain?"}
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            {isAr
              ? "تواصل معنا عبر نموذج التواصل أو اسأل المساعد الذكي 24/7 للحصول على إجابة فورية ومتابعة مخصصة."
              : "Reach out via our contact form or chat with our 24/7 AI Assistant for instant answers and follow-up."}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{labels["nav.contact"]}</span>
            </Link>
            <AiAgentTriggerButton
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-indigo-700"
            >
              <Bot className="h-4 w-4" />
              <span>
                {labels["hero.cta_ai"] ||
                  (isAr ? "تحدث مع المساعد الذكي" : "Ask AI Assistant")}
              </span>
            </AiAgentTriggerButton>
          </div>
        </div>
      </section>
    </>
  );
}
