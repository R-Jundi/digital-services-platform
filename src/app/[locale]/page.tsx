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
import { getRealDemoData } from "@/lib/demo-sites";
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

      {/* Hero Section — TransFunnel Business Consult Split Hero + Isometric Demo Gallery */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(135deg, var(--hero-from, #95938D) 0%, var(--hero-to, #7D7B75) 100%)",
        }}
      >
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Typography */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-md bg-black/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#f3d5a5]" />
                {labels["hero.badge"]}
              </span>

              <h1
                className={`mt-5 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.14] ${labelLineClass(
                  labelDisplay["hero.title"]
                )}`}
              >
                {labels["hero.title"]}
              </h1>

              <p
                className={`mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg ${labelLineClass(
                  labelDisplay["hero.subtitle"]
                )}`}
              >
                {labels["hero.subtitle"]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={`/${locale}/services`}
                  style={{ backgroundColor: "var(--brand-primary, #B8925A)" }}
                  className="inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:opacity-90"
                >
                  <span>{labels["hero.cta_primary"]}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${locale}/portfolio`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#13223A] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#1c3254]"
                >
                  <span>{labels["hero.cta_secondary"]}</span>
                </Link>
                <AiAgentTriggerButton
                  className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/10 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  <Bot className="h-4 w-4" />
                  <span>
                    {labels["hero.cta_ai"] ||
                      (isAr ? "تحدث مع المساعد الذكي" : "Ask AI Assistant")}
                  </span>
                </AiAgentTriggerButton>
              </div>
            </div>

            {/* Right Isometric Tilted Showcase Cards (Business Consult Signature) */}
            <div className="hidden lg:col-span-6 lg:block">
              <div className="relative mx-auto max-w-xl">
                <div className="grid grid-cols-2 gap-4 -rotate-6 scale-105">
                  {portfolio.slice(0, 4).map((item, idx) => {
                    const demo = getRealDemoData(
                      item.slug,
                      item.title_en,
                      item.title_ar
                    );
                    const img = item.image_url || demo.heroImage;
                    return (
                      <Link
                        key={item.id}
                        href={`/${locale}/demo/${item.slug}`}
                        className={`group overflow-hidden rounded-lg border-2 border-white/80 bg-white shadow-2xl transition duration-300 hover:-translate-y-1 hover:shadow-black/30 ${
                          idx % 2 === 1 ? "translate-y-6" : ""
                        }`}
                      >
                        <div className="flex items-center gap-1 bg-[#13223A] px-2.5 py-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B8925A]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                          <span className="ml-1 truncate text-[9px] font-bold uppercase tracking-wider text-white/80">
                            {isAr ? item.title_ar : item.title_en}
                          </span>
                        </div>
                        <img
                          src={img}
                          alt={isAr ? item.title_ar : item.title_en}
                          className="h-36 w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="bg-[#F7F5F0] px-3 py-2 text-[10px] font-bold text-[#13223A] truncate">
                          {isAr ? item.summary_ar : item.summary_en}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Key Stats Strip */}
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { v: labels["stats.projects_value"], l: labels["stats.projects_label"] },
              { v: labels["stats.seo_value"], l: labels["stats.seo_label"] },
              { v: labels["stats.delivery_value"], l: labels["stats.delivery_label"] },
              { v: labels["stats.support_value"], l: labels["stats.support_label"] },
            ].map((st, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-white/20 bg-[#13223A]/80 px-4 py-4 text-center backdrop-blur-xs"
              >
                <div className="text-2xl font-black text-[#f3d5a5] sm:text-3xl">
                  {st.v}
                </div>
                <div className="mt-1 text-xs font-semibold text-white/85">
                  {st.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Checker Section */}
      <section className="mx-auto -mt-8 max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        <DomainChecker locale={locale} labels={labels} compact />
      </section>

      {/* Executive 2-Column Editorial Statement Band (Business Consult Style) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 border-b border-[#DFDBD2] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl leading-snug">
              {isAr
                ? "لا حاجة لخبرة برمجية — نطلق مشروعك بالكامل"
                : "ZERO TECHNICAL HASSLE NEEDED"}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <p className="text-lg font-extrabold leading-relaxed text-slate-900 sm:text-xl">
              {isAr
                ? "نجمع بين التصميم الفاخر وهندسة محركات البحث SEO وتطبيقات الجوال وحجز النطاقات مع بوابات الدفع المحلية والعالمية في منصة واحدة متكاملة."
                : "We combine executive design, #1 Google SEO architecture, iOS & Android mobile apps, and domain registration with local & global payments under one roof."}
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              {isAr
                ? "تحكم بموقعك بالكامل بالعربية والإنجليزية عبر لوحة إدارة فورية ومساعد ذكي يرد على استفسارات عملائك على مدار الساعة."
                : "Manage every headline, service package, and sample website live in English & Arabic while our built-in AI Assistant answers client questions 24/7."}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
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
                className="consult-card rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sample Websites Marketing Showcase (Centered Gold-Kicker Business Consult Style) */}
      <section className="border-t border-[#DFDBD2] bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto text-center">
            <span className="inline-block text-sm font-bold tracking-widest uppercase text-[#B8925A]">
              {labels["portfolio.section_badge"]}
            </span>
            <h2
              className={`mt-2 text-3xl font-black uppercase tracking-tight text-slate-900 sm:text-4xl ${labelLineClass(
                labelDisplay["portfolio.section_title"]
              )}`}
            >
              {labels["portfolio.section_title"]}
            </h2>
            <p
              className={`mx-auto mt-3 text-base text-slate-600 ${labelLineClass(
                labelDisplay["portfolio.section_subtitle"]
              )}`}
            >
              {labels["portfolio.section_subtitle"]}
            </p>
          </div>

          <div className="mt-12">
            <PortfolioShowcase
              locale={locale}
              labels={labels}
              items={portfolio}
              limit={6}
            />
          </div>

          <div className="mt-10 text-center">
            <Link
              href={`/${locale}/portfolio`}
              className="inline-flex items-center gap-2 rounded-md bg-[#13223A] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition hover:bg-[#1c3254]"
            >
              <span>{isAr ? "عرض جميع النماذج" : "View All Sample Websites"}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section (Centered Gold-Kicker Business Consult Style) */}
      <section className="border-t border-[#DFDBD2] bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto text-center">
            <span className="inline-block text-sm font-bold tracking-widest uppercase text-[#B8925A]">
              {labels["services.section_badge"]}
            </span>
            <h2
              className={`mt-2 text-3xl font-black uppercase tracking-tight text-slate-900 sm:text-4xl ${labelLineClass(
                labelDisplay["services.section_title"]
              )}`}
            >
              {labels["services.section_title"]}
            </h2>
            <p
              className={`mx-auto mt-3 text-base text-slate-600 ${labelLineClass(
                labelDisplay["services.section_subtitle"]
              )}`}
            >
              {labels["services.section_subtitle"]}
            </p>
          </div>

          <div className="mt-12">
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

      {/* Payment Methods Trust Banner */}
      <section className="border-t border-[#DFDBD2] bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#13223A] p-8 text-white shadow-xl sm:p-12">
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
