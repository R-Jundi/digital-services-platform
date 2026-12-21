"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Clock, Globe, Laptop, Smartphone } from "lucide-react";
import type { Currency, Locale, ServiceRecord } from "@/lib/types";

interface ServiceCatalogProps {
  locale: Locale;
  labels: Record<string, string>;
  services: ServiceRecord[];
  initialCategory?: string;
  limit?: number;
  defaultCurrency?: Currency;
  discountPercent?: number;
}

export function ServiceCatalog({
  locale,
  labels,
  services,
  initialCategory = "all",
  limit,
  defaultCurrency = "USD",
  discountPercent = 0,
}: ServiceCatalogProps) {
  const isAr = locale === "ar";
  const [category, setCategory] = useState(initialCategory);
  const [currency, setCurrency] = useState<Currency>(defaultCurrency);

  const tabs = [
    { id: "all", label: labels["services.tab_all"] || "All Services" },
    { id: "website", label: labels["services.tab_website"] || "Websites", icon: Laptop },
    { id: "mobile_app", label: labels["services.tab_mobile_app"] || "Mobile Apps", icon: Smartphone },
    { id: "domain", label: labels["services.tab_domain"] || "Domains", icon: Globe },
  ];

  const filtered = services
    .filter((s) => category === "all" || s.category === category)
    .slice(0, limit || services.length);

  function billingLabel(cycle: ServiceRecord["billing_cycle"]) {
    if (cycle === "yearly") return isAr ? "/ سنوياً" : "/ year";
    if (cycle === "monthly") return isAr ? "/ شهرياً" : "/ month";
    return isAr ? "دفعة واحدة" : "one-time";
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                }`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-bold shadow-xs">
          {(["USD", "JOD"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              className={`rounded-lg px-3.5 py-1.5 transition ${
                currency === c
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {c === "USD" ? "$ USD" : "JOD د.أ"}
            </button>
          ))}
        </div>
      </div>

      <div className="layout-cards-grid mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => {
          const title = isAr ? s.title_ar : s.title_en;
          const desc = isAr ? s.short_desc_ar : s.short_desc_en;
          const features = isAr ? s.features_ar : s.features_en;
          const badge = isAr ? s.badge_ar : s.badge_en;
          const baseNum = currency === "JOD" ? s.price_jod : s.price_usd;
          const discountedNum =
            discountPercent > 0
              ? Math.round(baseNum * ((100 - discountPercent) / 100))
              : baseNum;
          const price =
            currency === "JOD" ? `${discountedNum} JOD` : `$${discountedNum}`;
          const origPrice =
            currency === "JOD" ? `${baseNum} JOD` : `$${baseNum}`;

          return (
            <article
              key={s.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg ${
                s.is_featured
                  ? "border-indigo-300 ring-1 ring-indigo-100"
                  : "border-slate-200"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                    {s.category === "website"
                      ? labels["services.tab_website"]
                      : s.category === "mobile_app"
                      ? labels["services.tab_mobile_app"]
                      : labels["services.tab_domain"]}
                  </span>
                  {badge && (
                    <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                      {badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {desc}
                </p>

                <div className="mt-5 flex items-baseline gap-2 border-y border-slate-100 py-4">
                  <span className="text-3xl font-black text-slate-900">{price}</span>
                  {discountPercent > 0 && (
                    <span className="text-sm font-bold text-slate-400 line-through">
                      {origPrice}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-slate-500">
                    {billingLabel(s.billing_cycle)}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-indigo-500" />
                  <span>
                    {labels["services.delivery_prefix"]} {s.delivery_days}{" "}
                    {labels["services.days"]}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href={`/${locale}/order?service=${encodeURIComponent(
                    s.slug
                  )}&currency=${currency}`}
                  className={`flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition ${
                    s.is_featured
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {labels["services.order_cta"] || "Order This Package"}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
