"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  Lock,
  Monitor,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { RealSampleWebsiteView } from "@/components/RealSampleWebsiteView";
import { getRealDemoData } from "@/lib/demo-sites";
import type { Locale, PortfolioRecord } from "@/lib/types";

interface PortfolioShowcaseProps {
  locale: Locale;
  labels: Record<string, string>;
  items: PortfolioRecord[];
  limit?: number;
}

export function PortfolioShowcase({
  locale,
  labels,
  items,
  limit,
}: PortfolioShowcaseProps) {
  const isAr = locale === "ar";
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<PortfolioRecord | null>(null);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  const categories = [
    { id: "all", label: isAr ? "الكل" : "All Showcase" },
    { id: "website", label: isAr ? "مواقع شركات" : "Websites" },
    { id: "ecommerce", label: isAr ? "متاجر إلكترونية" : "E-Commerce" },
    { id: "mobile_app", label: isAr ? "تطبيقات جوال" : "Mobile Apps" },
    { id: "saas", label: isAr ? "أنظمة SaaS" : "SaaS Platforms" },
  ];

  const visible = items
    .filter((i) => filter === "all" || i.category === filter)
    .slice(0, limit || items.length);

  const portfolioDisclaimer =
    labels["disclaimer.portfolio"] ||
    (isAr
      ? "إخلاء مسؤولية: جميع المواقع النموذجية والصور والعلامات والأسعار المعروضة أدناه هي نماذج توضيحية لأغراض العرض التسويقي فقط، ولا تمثل ارتباطاً بأي علامة تجارية خارجية."
      : "Showcase Disclaimer: All sample websites, imagery, brand names, and figures displayed are illustrative concept demos for marketing purposes only and do not imply endorsement by or affiliation with any third party.");

  return (
    <div>
      {!limit && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                filter === cat.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-400"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="layout-cards-grid grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => {
          const title = isAr ? item.title_ar : item.title_en;
          const summary = isAr ? item.summary_ar : item.summary_en;
          const highlights = isAr ? item.highlights_ar : item.highlights_en;
          const demo = getRealDemoData(item.slug, item.title_en, item.title_ar);
          const accent = item.preview_theme.accent || "#6366f1";

          return (
            <article
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-950/30"
            >
              {/* Real Website Screenshot Card with High-Res Photography */}
              <div
                className="relative cursor-pointer overflow-hidden bg-slate-950"
                onClick={() => {
                  setViewport(item.category === "mobile_app" ? "mobile" : "desktop");
                  setSelected(item);
                }}
              >
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between border-b border-white/10 bg-slate-950 px-3.5 py-2 text-[10px] text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <span
                    dir="ltr"
                    className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-200"
                  >
                    <Lock className="h-2.5 w-2.5 text-emerald-400" />
                    {item.slug}.demo
                  </span>
                  <span className="text-[9px] font-bold uppercase text-indigo-300">
                    {item.category.replace("_", " ")}
                  </span>
                </div>

                {/* Real Full-Bleed Website Hero Photo + Live Mini Navbar */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={demo.heroImage}
                    alt={title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/20" />

                  {/* Mini Sample Site Navbar Overlay */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between rounded-lg border border-white/15 bg-slate-950/60 px-3 py-1.5 text-[10px] text-white backdrop-blur-md">
                    <span className="font-black tracking-tight">
                      {isAr ? demo.brandAr : demo.brandEn}
                    </span>
                    <div className="hidden gap-2.5 text-[9px] text-white/80 sm:flex">
                      {(isAr ? demo.navAr : demo.navEn).slice(0, 3).map((n, idx) => (
                        <span key={idx}>{n}</span>
                      ))}
                    </div>
                  </div>

                  {/* Hero Caption Overlay */}
                  <div className="absolute bottom-3 inset-x-3 text-white">
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white shadow"
                      style={{ backgroundColor: accent }}
                    >
                      {isAr ? item.client_industry_ar : item.client_industry_en}
                    </span>
                    <h4 className="mt-1.5 line-clamp-1 text-sm font-black text-white">
                      {isAr
                        ? item.preview_theme.heroTitleAr || title
                        : item.preview_theme.heroTitleEn || title}
                    </h4>
                  </div>

                  {/* Hover Action Pill */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/0 transition duration-300 group-hover:bg-slate-950/40">
                    <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/90 px-4 py-2 text-xs font-bold text-white opacity-0 shadow-xl backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5 text-indigo-400" />
                      <span>{isAr ? "افتح الموقع الحي" : "Open Live Website"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {highlights.map((h, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700"
                      >
                        <CheckCircle2 className="h-3 w-3 shrink-0" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setViewport(item.category === "mobile_app" ? "mobile" : "desktop");
                      setSelected(item);
                    }}
                    className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-3 text-[11px] font-bold text-slate-800 transition hover:border-indigo-400"
                  >
                    <Eye className="h-3.5 w-3.5 shrink-0" />
                    <span>{isAr ? "معاينة الموقع" : "Live Website"}</span>
                  </button>
                  <Link
                    href={`/${locale}/demo/${encodeURIComponent(item.slug)}`}
                    target="_blank"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 transition hover:border-indigo-400"
                    title={isAr ? "فتح في نافذة كاملة" : "Open Fullscreen"}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/${locale}/order?sample=${encodeURIComponent(item.slug)}`}
                    style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
                    className="inline-flex h-9 min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2.5 text-[11px] font-bold text-white transition hover:opacity-90"
                  >
                    <Sparkles className="h-3 w-3 shrink-0" />
                    <span className="truncate">
                      {labels["portfolio.request_similar"] || "Build Similar"}
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Portfolio Legal Disclaimer */}
      <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        <p>{portfolioDisclaimer}</p>
      </div>

      {/* Full Interactive Real Sample Website Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 sm:p-5 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3">
              <div>
                <h3 className="text-sm font-extrabold text-white sm:text-base">
                  {isAr ? selected.title_ar : selected.title_en}
                </h3>
                <p className="text-xs text-slate-400">
                  {isAr ? selected.client_industry_ar : selected.client_industry_en}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 ${
                      viewport === "desktop"
                        ? "bg-indigo-600 text-white"
                        : "text-slate-300"
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span>{isAr ? "كمبيوتر" : "Desktop"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 ${
                      viewport === "mobile"
                        ? "bg-indigo-600 text-white"
                        : "text-slate-300"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>{isAr ? "جوال" : "Mobile"}</span>
                  </button>
                </div>
                <Link
                  href={`/${locale}/demo/${encodeURIComponent(selected.slug)}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-800"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">
                    {isAr ? "فتح بشاشة كاملة" : "Full Page"}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-900/80 p-3 sm:p-5">
              <div
                className={`mx-auto overflow-hidden rounded-2xl border border-white/15 shadow-2xl transition-all ${
                  viewport === "mobile" ? "max-w-[390px]" : "w-full"
                }`}
              >
                <RealSampleWebsiteView
                  item={selected}
                  locale={locale}
                  disclaimerText={portfolioDisclaimer}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
