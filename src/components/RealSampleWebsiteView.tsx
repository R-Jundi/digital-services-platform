"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { getRealDemoData } from "@/lib/demo-sites";
import type { Locale, PortfolioRecord } from "@/lib/types";

export function RealSampleWebsiteView({
  item,
  locale,
  disclaimerText,
}: {
  item: PortfolioRecord;
  locale: Locale;
  disclaimerText?: string;
}) {
  const isAr = locale === "ar";
  const demo = getRealDemoData(item.slug, item.title_en, item.title_ar);
  const accent = item.preview_theme.accent || "#4f46e5";
  const primary = item.preview_theme.primary || "#0f172a";
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const navLinks = isAr ? demo.navAr : demo.navEn;
  const brand = isAr ? demo.brandAr : demo.brandEn;
  const heroTitle = isAr
    ? item.preview_theme.heroTitleAr || item.title_ar
    : item.preview_theme.heroTitleEn || item.title_en;
  const heroSub = isAr
    ? item.preview_theme.heroSubtitleAr || item.summary_ar
    : item.preview_theme.heroSubtitleEn || item.summary_en;

  const defaultDisclaimer = isAr
    ? "إخلاء مسؤولية قانوني: هذا الموقع النموذجي وجميع الصور والعلامات والأسعار والأرقام المعروضة فيه هي لأغراض العرض التسويقي والتوضيحي فقط ولا تمثل أي جهة تجارية فعلية أو التزاماً تعاقدياً."
    : "Legal Disclaimer: This demonstration website and all names, images, prices, and figures displayed herein are illustrative concept samples for marketing showcase purposes only and do not represent any real third-party business or binding offer.";

  return (
    <div dir={isAr ? "rtl" : "ltr"} className="bg-slate-950 text-slate-100">
      {/* Real Sample Website Navigation Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4"
        style={{ backgroundColor: primary }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black text-white shadow"
            style={{ backgroundColor: accent }}
          >
            {brand.slice(0, 2).toUpperCase()}
          </span>
          <span className="text-base font-black tracking-tight text-white">
            {brand}
          </span>
        </div>

        <div className="hidden flex-wrap items-center gap-5 text-xs font-semibold text-white/80 sm:flex">
          {navLinks.map((n, i) => (
            <span key={i} className="cursor-pointer transition hover:text-white">
              {n}
            </span>
          ))}
        </div>

        <Link
          href={`/${locale}/order?sample=${encodeURIComponent(item.slug)}`}
          className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-white shadow transition hover:opacity-90"
          style={{ backgroundColor: accent }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{isAr ? "اطلب موقعاً مشابهاً" : "Build This Site"}</span>
        </Link>
      </div>

      {/* Full-Bleed Real Photography Hero */}
      <div className="relative min-h-[340px] w-full overflow-hidden">
        <img
          src={demo.heroImage}
          alt={brand}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/35" />

        <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-6 py-14 sm:py-20">
          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white shadow"
            style={{ backgroundColor: accent }}
          >
            <Star className="h-3 w-3 fill-white" />
            {isAr ? item.client_industry_ar : item.client_industry_en}
          </span>

          <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight text-white sm:text-4xl">
            {heroTitle}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {heroSub}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#demo-catalog"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white shadow-lg transition hover:opacity-90 sm:text-sm"
              style={{ backgroundColor: accent }}
            >
              <span>{isAr ? demo.ctaAr : demo.ctaEn}</span>
              <ArrowRight className={`h-4 w-4 ${isAr ? "rotate-180" : ""}`} />
            </a>
            <Link
              href={`/${locale}/order?sample=${encodeURIComponent(item.slug)}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20 sm:text-sm"
            >
              <span>{isAr ? "خصص هذا التصميم لعلامتك" : "Customize For Your Brand"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Key Metrics Strip */}
      <div className="border-y border-white/10 bg-slate-900/90 px-6 py-5">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-4 text-center">
          {(item.preview_theme.stats || []).slice(0, 3).map((st, idx) => (
            <div key={idx}>
              <div className="text-xl font-black text-white sm:text-2xl">
                {st.value}
              </div>
              <div className="text-xs font-medium text-slate-400">
                {isAr ? st.labelAr : st.labelEn}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real Image Showcase Cards */}
      <div id="demo-catalog" className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-xl font-black text-white sm:text-2xl">
              {isAr ? demo.itemsHeadingAr : demo.itemsHeadingEn}
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              {isAr
                ? "نموذج حي لبطاقات المنتجات والخدمات مع صور حقيقية وتجربة تفاعلية"
                : "Interactive real-image catalog section ready to connect to your live Admin CMS"}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            {isAr ? "متجاوب بالكامل • SEO عالي" : "100% Responsive • High SEO"}
          </span>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {demo.items.map((card, idx) => {
            const title = isAr ? card.titleAr : card.titleEn;
            const picked = selectedCard === title;
            return (
              <div
                key={idx}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-lg transition hover:-translate-y-1 hover:border-white/25"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold text-white shadow"
                    style={{ backgroundColor: accent }}
                  >
                    {isAr ? card.badgeAr : card.badgeEn}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-extrabold text-white">{title}</h4>
                    <span className="shrink-0 text-sm font-black text-emerald-400">
                      {isAr ? card.priceAr : card.priceEn}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {isAr ? card.subtitleAr : card.subtitleEn}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCard(picked ? null : title)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/15"
                  >
                    {picked ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{isAr ? "تم الاختيار في العرض" : "Selected in Demo"}</span>
                      </>
                    ) : (
                      <span>{isAr ? "معاينة / اختيار" : "Select / Quick Action"}</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlights Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-xs">
          <div className="flex flex-wrap gap-2">
            {(isAr ? item.highlights_ar : item.highlights_en).map((h, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {h}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <MapPin className="h-3.5 w-3.5" />
            {isAr ? "ثنائي اللغة EN / AR" : "Bilingual EN / AR Ready"}
          </span>
        </div>

        {/* Demo Legal Disclaimer */}
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-[11px] leading-relaxed text-amber-200/90">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>{disclaimerText || defaultDisclaimer}</p>
        </div>
      </div>
    </div>
  );
}
