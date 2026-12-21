"use client";

import { useState } from "react";
import { Check, Columns3, Moon, Palette, Percent, Save } from "lucide-react";
import type {
  Currency,
  LayoutCardView,
  LayoutLineMode,
  LayoutWidth,
  SiteSettings,
  ThemeMode,
} from "@/lib/types";

const SURFACE_MODES: Array<{
  id: ThemeMode;
  name: string;
  desc: string;
  bg: string;
  card: string;
  border: string;
}> = [
  {
    id: "consult",
    name: "Business Consult",
    desc: "Executive navy, warm ivory & gold",
    bg: "#EFECE6",
    card: "#FFFFFF",
    border: "#B8925A",
  },
  {
    id: "obsidian",
    name: "Obsidian Dark",
    desc: "Deep dark slate & luminous cards",
    bg: "#070b14",
    card: "#0f172a",
    border: "#1e293b",
  },
  {
    id: "midnight",
    name: "Midnight Navy",
    desc: "Rich royal navy executive surfaces",
    bg: "#050b1c",
    card: "#0d1a3b",
    border: "#1d3363",
  },
  {
    id: "charcoal",
    name: "Warm Charcoal",
    desc: "Modern neutral graphite dark mode",
    bg: "#0e0e11",
    card: "#1a1a20",
    border: "#2c2c36",
  },
  {
    id: "light",
    name: "Clean Light",
    desc: "Classic bright white & slate",
    bg: "#f8fafc",
    card: "#ffffff",
    border: "#cbd5e1",
  },
];

const THEME_PRESETS = [
  {
    id: "business_consult",
    name: "Executive Navy & Gold",
    primary: "#B8925A",
    accent: "#13223A",
    heroFrom: "#95938D",
    heroTo: "#7D7B75",
  },
  {
    id: "indigo",
    name: "Indigo Pro",
    primary: "#4f46e5",
    accent: "#10b981",
    heroFrom: "#020617",
    heroTo: "#1e1b4b",
  },
  {
    id: "emerald",
    name: "Emerald Trust",
    primary: "#059669",
    accent: "#f59e0b",
    heroFrom: "#022c22",
    heroTo: "#064e3b",
  },
  {
    id: "navy_gold",
    name: "Royal Navy & Gold",
    primary: "#1d4ed8",
    accent: "#d97706",
    heroFrom: "#0f172a",
    heroTo: "#1e3a8a",
  },
  {
    id: "ocean",
    name: "Ocean Teal",
    primary: "#0d9488",
    accent: "#38bdf8",
    heroFrom: "#042f2e",
    heroTo: "#164e63",
  },
  {
    id: "crimson",
    name: "Crimson Bold",
    primary: "#e11d48",
    accent: "#f59e0b",
    heroFrom: "#1f0910",
    heroTo: "#4c0519",
  },
  {
    id: "violet",
    name: "Midnight Violet",
    primary: "#7c3aed",
    accent: "#ec4899",
    heroFrom: "#0f0720",
    heroTo: "#3b0764",
  },
];

export function AdminThemePricingTab({
  settings,
  onChange,
  onSave,
}: {
  settings: SiteSettings;
  onChange: (next: SiteSettings) => void;
  onSave: (e: React.FormEvent) => Promise<void>;
}) {
  const [saved, setSaved] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    await onSave(e);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Website Theme & Pricing Schemes
          </h2>
          <p className="text-xs text-slate-500">
            Customize colors, hero theme, default currency, exchange rate, and promotional pricing live across EN & AR.
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
        >
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          <span>{saved ? "Applied Live!" : "Save Theme & Pricing"}</span>
        </button>
      </div>

      {/* Surface Mode Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <Moon className="h-5 w-5 text-indigo-500" />
          <span>Website Surface Mode (Dark / Midnight / Charcoal / Light)</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SURFACE_MODES.map((m) => {
            const active = (settings.theme_mode || "obsidian") === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onChange({ ...settings, theme_mode: m.id })}
                className={`rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-indigo-500 ring-1 ring-indigo-500"
                    : "border-slate-200 hover:border-indigo-400"
                }`}
              >
                <div
                  className="mb-2.5 flex h-10 items-center justify-center rounded-lg border p-2"
                  style={{ backgroundColor: m.bg, borderColor: m.border }}
                >
                  <div
                    className="h-4 w-full rounded"
                    style={{ backgroundColor: m.card, border: `1px solid ${m.border}` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">{m.name}</span>
                  {active && (
                    <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      Active
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[11px] text-slate-500">{m.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Display & Layout Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <Columns3 className="h-5 w-5 text-indigo-500" />
          <span>Display & Layout Options (Single-Row vs Multi-Row & Grid)</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-slate-600">
              Line & Button Display Mode
            </label>
            <select
              value={settings.layout_line_mode || "single"}
              onChange={(e) =>
                onChange({
                  ...settings,
                  layout_line_mode: e.target.value as LayoutLineMode,
                })
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
            >
              <option value="single">Single-Row Compact (No 2-Row Wraps)</option>
              <option value="wrap">Multi-Row Relaxed Wrap</option>
            </select>
            <p className="mt-1 text-[11px] text-slate-500">
              Keeps navbar links, hero buttons, and headlines on clean single rows.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              Page Container Width
            </label>
            <select
              value={settings.layout_width || "wide"}
              onChange={(e) =>
                onChange({
                  ...settings,
                  layout_width: e.target.value as LayoutWidth,
                })
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
            >
              <option value="standard">Standard (1280px)</option>
              <option value="wide">Wide (1440px — Recommended)</option>
              <option value="full">Full Screen Width (96%)</option>
            </select>
            <p className="mt-1 text-[11px] text-slate-500">
              Wider containers give lines more room so fewer items wrap.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              Services & Portfolio Cards Layout
            </label>
            <select
              value={settings.layout_card_view || "grid_3"}
              onChange={(e) =>
                onChange({
                  ...settings,
                  layout_card_view: e.target.value as LayoutCardView,
                })
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
            >
              <option value="grid_3">3 Columns Grid</option>
              <option value="grid_4">4 Columns Wide Grid</option>
              <option value="grid_2">2 Columns Large Cards</option>
              <option value="list">1 Column Full-Width Rows (List)</option>
            </select>
            <p className="mt-1 text-[11px] text-slate-500">
              Choose how service packages and sample websites are arranged.
            </p>
          </div>
        </div>
      </div>

      {/* Theme Presets & Colors */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <Palette className="h-5 w-5 text-indigo-600" />
          <span>Website Theme & Brand Palette</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {THEME_PRESETS.map((preset) => {
            const active = settings.theme_preset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  onChange({
                    ...settings,
                    theme_preset: preset.id,
                    theme_primary: preset.primary,
                    theme_accent: preset.accent,
                    theme_hero_from: preset.heroFrom,
                    theme_hero_to: preset.heroTo,
                  })
                }
                className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {preset.name}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span
                      className="h-4 w-4 rounded-full border border-black/10"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <span
                      className="h-4 w-4 rounded-full border border-black/10"
                      style={{ backgroundColor: preset.accent }}
                    />
                    <span
                      className="h-4 w-8 rounded-full border border-black/10"
                      style={{
                        background: `linear-gradient(90deg, ${preset.heroFrom}, ${preset.heroTo})`,
                      }}
                    />
                  </div>
                </div>
                {active && (
                  <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Primary Button & Brand", key: "theme_primary" as const },
            { label: "Accent Highlight", key: "theme_accent" as const },
            { label: "Hero Gradient Start", key: "theme_hero_from" as const },
            { label: "Hero Gradient End", key: "theme_hero_to" as const },
          ].map((item) => (
            <div key={item.key}>
              <label className="block text-xs font-bold text-slate-600">
                {item.label}
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  type="color"
                  value={settings[item.key]}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      theme_preset: "custom",
                      [item.key]: e.target.value,
                    })
                  }
                  className="h-9 w-12 cursor-pointer rounded-lg border border-slate-300"
                />
                <input
                  type="text"
                  value={settings[item.key]}
                  onChange={(e) =>
                    onChange({
                      ...settings,
                      theme_preset: "custom",
                      [item.key]: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 font-mono text-xs"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Live Mini Hero Preview */}
        <div
          className="rounded-2xl p-6 text-white"
          style={{
            background: `linear-gradient(135deg, ${settings.theme_hero_from}, ${settings.theme_hero_to})`,
          }}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-white/70">
            Live Theme Preview
          </div>
          <div className="mt-1 text-lg font-black">
            Your Bilingual High-SEO Storefront Header & Hero
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span
              className="rounded-lg px-3.5 py-1.5 text-xs font-bold text-white"
              style={{ backgroundColor: settings.theme_primary }}
            >
              Primary CTA Button
            </span>
            <span
              className="rounded-lg px-3.5 py-1.5 text-xs font-bold text-white"
              style={{ backgroundColor: settings.theme_accent }}
            >
              Accent Badge
            </span>
          </div>
        </div>
      </div>

      {/* Pricing Schemes */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <Percent className="h-5 w-5 text-emerald-600" />
          <span>Global Pricing Scheme & Promotional Rules</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-slate-600">
              Default Display Currency
            </label>
            <select
              value={settings.default_currency}
              onChange={(e) =>
                onChange({
                  ...settings,
                  default_currency: e.target.value as Currency,
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
            >
              <option value="USD">USD ($)</option>
              <option value="JOD">JOD (د.أ)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600">
              USD → JOD Rate Reference
            </label>
            <input
              type="text"
              value={settings.jod_rate}
              onChange={(e) => onChange({ ...settings, jod_rate: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600">
              Global Promo Discount (%)
            </label>
            <input
              type="number"
              min={0}
              max={80}
              value={settings.pricing_discount_percent}
              onChange={(e) =>
                onChange({
                  ...settings,
                  pricing_discount_percent: e.target.value,
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-600">
              Top Promo Announcement Banner (English, optional)
            </label>
            <input
              type="text"
              value={settings.pricing_promo_en}
              onChange={(e) =>
                onChange({ ...settings, pricing_promo_en: e.target.value })
              }
              placeholder="e.g. Launch Offer: 15% off all websites & mobile apps!"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600">
              Top Promo Announcement Banner (Arabic, optional)
            </label>
            <input
              type="text"
              dir="rtl"
              value={settings.pricing_promo_ar}
              onChange={(e) =>
                onChange({ ...settings, pricing_promo_ar: e.target.value })
              }
              placeholder="مثال: عرض الإطلاق: خصم 15% على جميع المواقع والتطبيقات!"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
