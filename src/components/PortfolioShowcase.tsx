"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Eye,
  Lock,
  Monitor,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import type { Locale, PortfolioRecord } from "@/lib/types";

interface PortfolioShowcaseProps {
  locale: Locale;
  labels: Record<string, string>;
  items: PortfolioRecord[];
  limit?: number;
}

function RichDeviceMockup({
  item,
  isAr,
}: {
  item: PortfolioRecord;
  isAr: boolean;
}) {
  const theme = item.preview_theme;
  const primary = theme.primary || "#0f172a";
  const secondary = theme.secondary || "#1e1b4b";
  const accent = theme.accent || "#6366f1";
  const heroTitle = isAr
    ? theme.heroTitleAr || item.title_ar
    : theme.heroTitleEn || item.title_en;
  const industry = isAr ? item.client_industry_ar : item.client_industry_en;
  const stats = (theme.stats || []).slice(0, 3);

  // Mobile App Bezel Mockup
  if (item.category === "mobile_app") {
    return (
      <div
        className="relative flex h-60 items-center justify-center overflow-hidden px-5 pt-5 pb-3"
        style={{
          background: `radial-gradient(circle at 20% 15%, ${accent}40, transparent 55%), linear-gradient(145deg, ${primary}, ${secondary})`,
        }}
      >
        {/* Ambient Glow */}
        <div
          className="pointer-events-none absolute -bottom-10 h-32 w-48 rounded-full opacity-40 blur-2xl"
          style={{ backgroundColor: accent }}
        />

        {/* Sleek Phone Frame */}
        <div className="relative flex h-full w-44 flex-col overflow-hidden rounded-[1.6rem] border-[3px] border-white/25 bg-slate-950/90 p-2.5 text-white shadow-2xl transition duration-300 group-hover:-translate-y-1">
          {/* Notch */}
          <div className="mx-auto mb-2 h-3 w-14 rounded-full bg-black/90 ring-1 ring-white/10" />

          {/* App Header */}
          <div className="flex items-center justify-between px-1">
            <span
              className="rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: accent }}
            >
              {industry}
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>

          {/* App Hero Card */}
          <div
            className="mt-2 rounded-xl p-2.5 text-white"
            style={{
              background: `linear-gradient(135deg, ${accent}, ${secondary})`,
            }}
          >
            <div className="line-clamp-2 text-[10px] font-extrabold leading-tight">
              {heroTitle}
            </div>
            <div className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-white/20 px-1.5 py-0.5 text-[8px] font-bold">
              <Star className="h-2.5 w-2.5 fill-amber-300 text-amber-300" />
              <span>4.9 • iOS & Android</span>
            </div>
          </div>

          {/* Mini KPI tiles */}
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {stats.slice(0, 2).map((st, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-center"
              >
                <div className="text-[10px] font-black">{st.value}</div>
                <div className="truncate text-[7px] text-slate-400">
                  {isAr ? st.labelAr : st.labelEn}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Tab Bar */}
          <div className="mt-auto flex items-center justify-around border-t border-white/10 pt-1.5">
            <span className="h-1.5 w-4 rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-1.5 w-3 rounded-full bg-white/25" />
            <span className="h-1.5 w-3 rounded-full bg-white/25" />
            <span className="h-1.5 w-3 rounded-full bg-white/25" />
          </div>
        </div>
      </div>
    );
  }

  // Desktop Browser Window Mockup (SaaS, E-Commerce, Website)
  return (
    <div
      className="relative h-60 overflow-hidden p-4 pb-0 text-white"
      style={{
        background: `radial-gradient(circle at 85% 15%, ${accent}45, transparent 50%), linear-gradient(145deg, ${primary}, ${secondary})`,
      }}
    >
      {/* Realistic Browser Window */}
      <div className="flex h-full flex-col overflow-hidden rounded-t-xl border border-b-0 border-white/20 bg-slate-950/80 shadow-2xl backdrop-blur-md transition duration-300 group-hover:-translate-y-1">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/90" />
            <span className="h-2 w-2 rounded-full bg-amber-400/90" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
          </div>
          <div
            dir="ltr"
            className="flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-0.5 text-[9px] font-medium text-white/80"
          >
            <Lock className="h-2.5 w-2.5 text-emerald-400" />
            <span>https://{item.slug}.live</span>
          </div>
          <div className="h-2 w-6 rounded-full bg-white/15" />
        </div>

        {/* Category-specific Rich UI Interior */}
        {item.category === "saas" ? (
          <div className="grid flex-1 grid-cols-12 gap-2.5 p-3">
            {/* Mini Sidebar */}
            <div className="col-span-3 flex flex-col gap-1.5 rounded-lg bg-white/5 p-2">
              <div className="h-2 w-10 rounded-full" style={{ backgroundColor: accent }} />
              <div className="h-1.5 w-full rounded-full bg-white/20" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
              <div className="mt-auto h-5 rounded-md bg-white/10" />
            </div>
            {/* Dashboard Canvas */}
            <div className="col-span-9 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="truncate text-[10px] font-extrabold text-white">
                  {heroTitle}
                </div>
                <BarChart3 className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {stats.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-white/10 bg-white/5 p-1.5"
                  >
                    <div className="text-[11px] font-black text-white">{st.value}</div>
                    <div className="truncate text-[8px] text-slate-400">
                      {isAr ? st.labelAr : st.labelEn}
                    </div>
                  </div>
                ))}
              </div>
              {/* Sparkline Chart */}
              <div className="mt-auto flex h-14 items-end gap-1.5 rounded-lg border border-white/10 bg-white/5 p-2">
                {[38, 52, 46, 68, 62, 82, 75, 96].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-xs transition-all"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i >= 6 ? accent : "rgba(255,255,255,0.22)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : item.category === "ecommerce" ? (
          <div className="flex flex-1 flex-col gap-2 p-3">
            {/* Store Nav */}
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white"
                style={{ backgroundColor: accent }}
              >
                {industry}
              </span>
              <div className="flex items-center gap-1.5 text-[9px] text-white/80">
                <ShoppingBag className="h-3 w-3" style={{ color: accent }} />
                <span>24/7 Checkout</span>
              </div>
            </div>
            <div className="line-clamp-1 text-xs font-extrabold text-white">
              {heroTitle}
            </div>
            {/* Mini Product Shelf */}
            <div className="mt-auto grid grid-cols-3 gap-2">
              {stats.map((st, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-lg border border-white/10 bg-white/5 p-2"
                >
                  <div
                    className="mb-1.5 h-8 rounded-md"
                    style={{
                      background: `linear-gradient(135deg, ${accent}66, rgba(255,255,255,0.08))`,
                    }}
                  />
                  <div className="text-[10px] font-black text-white">{st.value}</div>
                  <div className="truncate text-[8px] text-slate-400">
                    {isAr ? st.labelAr : st.labelEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-between p-3.5">
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: accent }}
                >
                  {industry}
                </span>
                <div className="flex gap-1.5">
                  <span className="h-1.5 w-6 rounded-full bg-white/25" />
                  <span className="h-1.5 w-6 rounded-full bg-white/25" />
                </div>
              </div>
              <h4 className="mt-2.5 line-clamp-2 text-sm font-black leading-snug text-white">
                {heroTitle}
              </h4>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {stats.map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-white/10 bg-white/10 px-2 py-1.5 text-center backdrop-blur-xs"
                >
                  <div className="text-xs font-black text-white">{st.value}</div>
                  <div className="truncate text-[8px] text-white/75">
                    {isAr ? st.labelAr : st.labelEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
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

          return (
            <article
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-950/30"
            >
              {/* Rich Interactive Device Showcase */}
              <div
                className="relative cursor-pointer"
                onClick={() => {
                  setViewport(item.category === "mobile_app" ? "mobile" : "desktop");
                  setSelected(item);
                }}
              >
                <RichDeviceMockup item={item} isAr={isAr} />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/0 transition duration-300 group-hover:bg-slate-950/35">
                  <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/85 px-4 py-2 text-xs font-bold text-white opacity-0 shadow-xl backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Eye className="h-3.5 w-3.5 text-indigo-400" />
                    <span>{isAr ? "معاينة تفاعلية حيّة" : "Launch Live Demo"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900">{title}</h3>
                    <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-indigo-700">
                      {item.category.replace("_", " ")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:border-indigo-400"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{labels["portfolio.preview_btn"] || "Live Demo"}</span>
                  </button>
                  <Link
                    href={`/${locale}/order?sample=${encodeURIComponent(item.slug)}`}
                    style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{labels["portfolio.request_similar"] || "Build Similar"}</span>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5">
              <div>
                <h3 className="text-base font-extrabold text-white">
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
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-900/60 p-6">
              <div
                className={`mx-auto overflow-hidden rounded-2xl border border-white/15 shadow-2xl transition-all ${
                  viewport === "mobile" ? "max-w-[360px]" : "w-full"
                }`}
                style={{
                  background: `linear-gradient(135deg, ${
                    selected.preview_theme.primary || "#0f172a"
                  }, ${selected.preview_theme.secondary || "#1e1b4b"})`,
                }}
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-2.5 text-xs text-white/80">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span dir="ltr" className="font-mono text-[11px]">
                    https://{selected.slug}.digitalcraft.demo
                  </span>
                </div>

                <div className="p-6 sm:p-8 text-white">
                  <span
                    className="inline-block rounded-full px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: selected.preview_theme.accent || "#6366f1",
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
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
                    {isAr ? selected.summary_ar : selected.summary_en}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {(selected.preview_theme.stats || []).map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-white/15 bg-black/25 p-3.5 text-center backdrop-blur-xs"
                      >
                        <div className="text-xl font-black text-white">
                          {st.value}
                        </div>
                        <div className="mt-0.5 text-xs text-white/75">
                          {isAr ? st.labelAr : st.labelEn}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {(isAr ? selected.highlights_ar : selected.highlights_en).map(
                      (h, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                          {h}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-950 px-5 py-3.5">
              <div className="flex flex-wrap gap-1.5">
                {selected.tech_stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/${locale}/order?sample=${encodeURIComponent(selected.slug)}`}
                onClick={() => setSelected(null)}
                style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white hover:opacity-90"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {isAr ? "اطلب مشروعاً مشابهاً الآن" : "Build a Project Like This"}
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
