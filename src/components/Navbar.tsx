"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Globe, Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { openWhatsAppChatBox } from "@/components/WhatsAppChatWidget";
import type { Locale } from "@/lib/types";

interface NavbarProps {
  locale: Locale;
  labels: Record<string, string>;
  whatsappUrl: string;
}

export function Navbar({ locale, labels, whatsappUrl }: NavbarProps) {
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
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
              {labels["brand.name"] || "DigitalCraft"}
            </div>
            <div className="text-xs font-medium text-slate-500">
              {labels["brand.tagline"] || "Web, Mobile & Domains"}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active =
              item.href === `/${locale}`
                ? pathname === `/${locale}`
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href={switchedPath}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
            title={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          >
            <Globe className="h-4 w-4" />
            <span>{locale === "ar" ? "English" : "العربية"}</span>
          </Link>

          <button
            type="button"
            onClick={() => openWhatsAppChatBox()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </button>

          <Link
            href={`/${locale}/order`}
            className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            {labels["nav.order_now"] || "Start Project"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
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
                openWhatsAppChatBox();
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
            <Link
              href={`/${locale}/order`}
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              {labels["nav.order_now"] || "Start Project"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
