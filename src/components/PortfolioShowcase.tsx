"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  Monitor,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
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
    { id: "all", label: isAr ? "الكل" : "All Samples" },
    { id: "website", label: isAr ? "مواقع شركات" : "Websites" },
    { id: "ecommerce", label: isAr ? "متاجر إلكترونية" : "E-Commerce" },
    { id: "mobile_app", label: isAr ? "تطبيقات جوال" : "Mobile Apps" },
    { id: "saas", label: isAr ? "أنظمة SaaS" : "SaaS Platforms" },
  ];

  const visible = items
    .filter((i) => filter === "all" || i.category === filter)
    .slice(0, limit || items.length);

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
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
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
          const industry = isAr ? item.client_industry_ar : item.client_industry_en;
          const summary = isAr ? item.summary_ar : item.summary_en;
          const highlights = isAr ? item.highlights_ar : item.highlights_en;
          const theme = item.preview_theme;

          return (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              {/* Miniature Live Website Browser Mockup */}
              <div
                className="relative p-4 text-white"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary || "#0f172a"}, ${
                    theme.secondary || "#1e293b"
                  })`,
                }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span
                    dir="ltr"
                    className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/80"
                  >
                    {item.slug}.demo
                  </span>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                    style={{ backgroundColor: theme.accent || "#3b82f6" }}
                  >
                    {industry}
                  </span>
                  <h4 className="mt-2 line-clamp-2 text-sm font-extrabold leading-snug text-white">
                    {isAr ? theme.heroTitleAr || title : theme.heroTitleEn || title}
                  </h4>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {(theme.stats || []).slice(0, 3).map((st, idx) => (
                      <div key={idx} className="rounded-lg bg-black/25 p-2 text-center">
                        <div className="text-xs font-black text-white">{st.value}</div>
                        <div className="truncate text-[9px] text-white/75">
                          {isAr ? st.labelAr : st.labelEn}
                        </div>
                      </div>
                    ))}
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
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setViewport("desktop");
                      setSelected(item);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{labels["portfolio.preview_btn"] || "Interactive Preview"}</span>
                  </button>
                  <Link
                    href={`/${locale}/order?sample=${encodeURIComponent(item.slug)}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{labels["portfolio.request_similar"] || "Request Similar"}</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Live Preview Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {isAr ? selected.title_ar : selected.title_en}
                </h3>
                <p className="text-xs text-slate-500">
                  {isAr ? selected.client_industry_ar : selected.client_industry_en}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    className={`rounded-md p-1.5 ${
                      viewport === "desktop"
                        ? "bg-indigo-600 text-white"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                    title="Desktop View"
                  >
                    <Monitor className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    className={`rounded-md p-1.5 ${
                      viewport === "mobile"
                        ? "bg-indigo-600 text-white"
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                    title="Mobile View"
                  >
                    <Smartphone className="h-4 w-4" />
                  </button>
                </div>
                {selected.demo_url && (
                  <a
                    href={selected.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {isAr ? "فتح الرابط" : "Open Live"}
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-100 p-5">
              <div
                className={`mx-auto overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-lg transition-all ${
                  viewport === "mobile" ? "max-w-[360px]" : "w-full"
                }`}
              >
                <div
                  className="p-8 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${
                      selected.preview_theme.primary || "#0f172a"
                    }, ${selected.preview_theme.secondary || "#1e293b"})`,
                  }}
                >
                  <span
                    className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white"
                    style={{
                      backgroundColor: selected.preview_theme.accent || "#3b82f6",
                    }}
                  >
                    {isAr
                      ? selected.client_industry_ar
                      : selected.client_industry_en}
                  </span>
                  <h4 className="mt-4 text-2xl font-black leading-tight sm:text-3xl">
                    {isAr
                      ? selected.preview_theme.heroTitleAr || selected.title_ar
                      : selected.preview_theme.heroTitleEn || selected.title_en}
                  </h4>
                  <p className="mt-2 max-w-xl text-sm text-white/80">
                    {isAr
                      ? selected.preview_theme.heroSubtitleAr || selected.summary_ar
                      : selected.preview_theme.heroSubtitleEn || selected.summary_en}
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {(selected.preview_theme.stats || []).map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-white/15 bg-white/10 p-3 text-center"
                      >
                        <div className="text-lg font-black">{st.value}</div>
                        <div className="text-xs text-white/75">
                          {isAr ? st.labelAr : st.labelEn}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                    {isAr ? "الأقسام والمزايا المضمّنة" : "Included Sections & Capabilities"}
                  </h5>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {(selected.preview_theme.sections || []).map((sec, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-semibold text-slate-800"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>{sec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {selected.tech_stack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-4">
              <p className="text-xs text-slate-500">
                {isAr
                  ? "يمكننا تخصيص هذا التصميم بالكامل لعلامتك التجارية باللغتين العربية والإنجليزية."
                  : "We can customize this entire layout for your brand in both English & Arabic."}
              </p>
              <Link
                href={`/${locale}/order?sample=${encodeURIComponent(selected.slug)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
              >
                <Sparkles className="h-4 w-4" />
                <span>{labels["portfolio.request_similar"] || "Request Similar Website"}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
