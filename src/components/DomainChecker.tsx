"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Globe2, Loader2, Search, XCircle } from "lucide-react";
import type { Currency, Locale } from "@/lib/types";

interface DomainResult {
  domain: string;
  tld: string;
  status: "available" | "taken";
  price_usd: number;
  price_jod: number;
  service_id: number | null;
  service_slug: string;
}

interface DomainCheckerProps {
  locale: Locale;
  labels: Record<string, string>;
  compact?: boolean;
}

export function DomainChecker({ locale, labels, compact }: DomainCheckerProps) {
  const isAr = locale === "ar";
  const [query, setQuery] = useState("");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<DomainResult[] | null>(null);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/public/domain-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || (isAr ? "حدث خطأ في البحث" : "Search failed"));
        setResults(null);
      } else {
        setResults(data.results);
      }
    } catch {
      setError(isAr ? "تعذر الاتصال بالخادم" : "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            <Globe2 className="h-3.5 w-3.5" />
            {labels["domains.section_badge"]}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {labels["domains.section_title"]}
          </h2>
          {!compact && (
            <p className="mt-1.5 text-sm text-slate-600">
              {labels["domains.section_subtitle"]}
            </p>
          )}
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 text-xs font-bold">
          {(["USD", "JOD"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              className={`rounded-md px-3 py-1.5 transition ${
                currency === c
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSearch} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 ltr:left-3.5 rtl:right-3.5" />
          <input
            type="text"
            dir="ltr"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels["domains.placeholder"]}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 text-sm font-medium text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 ltr:pl-11 ltr:pr-4 rtl:pr-11 rtl:pl-4"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
          <span>{labels["domains.search_btn"]}</span>
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
        {[".com", ".jo", ".com.jo", ".net", ".org", ".io", ".ai"].map((tld) => (
          <span
            key={tld}
            dir="ltr"
            className="rounded-md bg-slate-100 px-2.5 py-1 font-semibold text-slate-700"
          >
            {tld}
          </span>
        ))}
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {results && (
        <div className="mt-6 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200">
          {results.map((item) => (
            <div
              key={item.domain}
              className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3.5 hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                {item.status === "available" ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-slate-400" />
                )}
                <div>
                  <div dir="ltr" className="font-bold text-slate-900">
                    {item.domain}
                  </div>
                  <div
                    className={`text-xs font-semibold ${
                      item.status === "available"
                        ? "text-emerald-600"
                        : "text-slate-500"
                    }`}
                  >
                    {item.status === "available"
                      ? isAr
                        ? "متاح للتسجيل"
                        : "Available to Register"
                      : isAr
                      ? "مسجّل مسبقاً"
                      : "Already Registered"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-end">
                  <div className="text-base font-extrabold text-slate-900">
                    {currency === "JOD"
                      ? `${item.price_jod} JOD`
                      : `$${item.price_usd}`}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {isAr ? "/ سنوياً" : "/ year"}
                  </div>
                </div>
                {item.status === "available" ? (
                  <Link
                    href={`/${locale}/order?service=${encodeURIComponent(
                      item.service_slug
                    )}&domain=${encodeURIComponent(item.domain)}&currency=${currency}`}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-700"
                  >
                    {isAr ? "احجز النطاق" : "Buy Domain"}
                  </Link>
                ) : (
                  <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500">
                    {isAr ? "غير متاح" : "Unavailable"}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
