"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bot, Globe, Menu, Sparkles, X } from "lucide-react";
import { openAiAgentChat } from "@/components/AiAgentWidget";
import type { Locale } from "@/lib/types";

interface NavbarProps {
  locale: Locale;
  labels: Record<string, string>;
}

export function Navbar({ locale, labels }: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);

  const otherLocale: Locale = locale === "ar" ? "en" : "ar";
  const switchedPath = pathname.startsWith(`/${locale}`)
    ? `/${otherLocale}${pathname.slice(locale.length + 1)}`
    : `/${otherLocale}`;

  const navItems = [
    { href: `/${locale}`, label: labels["nav.home"] || "Home" },
    { href: `/${locale}/services`, label: labels["nav.services"] || "Services" },
    { href: `/${locale}/domains`, label: labels["nav.domains"] || "Domains" },
    { href: `/${locale}/portfolio`, label: labels["nav.portfolio"] || "Sample Websites" },
    { href: `/${locale}/contact`, label: labels["nav.contact"] || "Contact Us" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex shrink-0 items-center gap-2.5">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
            style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
          >
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="whitespace-nowrap">
            <div className="nav-brand-title text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
              {labels["brand.name"] || "DigitalCraft"}
            </div>
            <div className="nav-brand-sub text-xs font-medium text-slate-500">
              {labels["brand.tagline"] || "Web, Mobile & Domains"}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active =
              item.href === `/${locale}`
                ? pathname === `/${locale}`
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "nav-active-link bg-slate-100 text-slate-950"
                    : "text-slate-600 hover:bg-white/10 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Link
            href={switchedPath}
            className="nav-pill-btn inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-slate-400"
            title={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          >
            <Globe className="h-4 w-4 shrink-0" />
            <span>{locale === "ar" ? "English" : "العربية"}</span>
          </Link>

          <button
            type="button"
            onClick={() => openAiAgentChat()}
            className="nav-pill-btn inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-100"
          >
            <Bot className="h-4 w-4 shrink-0" style={{ color: "var(--brand-primary, #B8925A)" }} />
            <span>{locale === "ar" ? "المساعد الذكي" : "AI Assistant"}</span>
          </button>

          <Link
            href={`/${locale}/order`}
            style={{ backgroundColor: "var(--brand-primary, #B8925A)" }}
            className="inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:opacity-90"
          >
            {labels["nav.order_now"] || "Start Project"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            <Link
              href={switchedPath}
              onClick={() => setOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
            >
              <Globe className="h-4 w-4" />
              {locale === "ar" ? "English" : "العربية"}
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openAiAgentChat();
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              <Bot className="h-4 w-4" />
              {locale === "ar" ? "المساعد الذكي" : "AI Assistant"}
            </button>
            <Link
              href={`/${locale}/order`}
              onClick={() => setOpen(false)}
              style={{ backgroundColor: "var(--brand-primary, #4f46e5)" }}
              className="inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
            >
              {labels["nav.order_now"] || "Start Project"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
