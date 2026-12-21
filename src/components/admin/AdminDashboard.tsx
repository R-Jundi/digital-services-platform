"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Bot,
  Check,
  CreditCard,
  DollarSign,
  ExternalLink,
  Inbox,
  Languages,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Package,
  Palette,
  Save,
  Settings,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type {
  ContactInquiryRecord,
  OrderRecord,
  PaymentMethodRecord,
  SiteSettings,
} from "@/lib/types";
import { AdminInquiriesTab } from "./AdminInquiriesTab";
import { AdminLabelsTab } from "./AdminLabelsTab";
import { AdminOrdersTab } from "./AdminOrdersTab";
import { AdminPortfolioTab } from "./AdminPortfolioTab";
import { AdminServicesTab } from "./AdminServicesTab";
import { AdminThemePricingTab } from "./AdminThemePricingTab";

type TabId =
  | "overview"
  | "orders"
  | "services"
  | "theme"
  | "labels"
  | "portfolio"
  | "payments"
  | "inquiries"
  | "settings";

interface OverviewData {
  stats: {
    totalOrders: number;
    paidOrders: number;
    awaitingVerification: number;
    newInquiries: number;
    totalInquiries: number;
    activeServices: number;
    activePortfolio: number;
    totalRevenueUsd: number;
    pendingAmountUsd: number;
  };
  recentOrders: OrderRecord[];
  recentInquiries: ContactInquiryRecord[];
}

export function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [savingMsg, setSavingMsg] = useState("");
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [pwMsg, setPwMsg] = useState("");

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) setOverview(await res.json());
  }, []);

  const loadPayments = useCallback(async () => {
    const res = await fetch("/api/admin/payment-methods");
    if (res.ok) {
      const d = await res.json();
      setPaymentMethods(d.paymentMethods || []);
    }
  }, []);

  const loadInquiries = useCallback(async () => {
    const res = await fetch("/api/admin/inquiries");
    if (res.ok) {
      const d = await res.json();
      setInquiries(d.inquiries || []);
    }
  }, []);

  const loadSettings = useCallback(async () => {
    const res = await fetch("/api/admin/settings");
    if (res.ok) {
      const d = await res.json();
      setSettings(d.settings);
    }
  }, []);

  useEffect(() => {
    loadOverview();
    loadPayments();
    loadInquiries();
    loadSettings();
  }, [loadOverview, loadPayments, loadInquiries, loadSettings]);

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.refresh();
  }

  async function savePaymentMethod(pm: PaymentMethodRecord) {
    const res = await fetch("/api/admin/payment-methods", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pm),
    });
    if (res.ok) {
      const d = await res.json();
      setPaymentMethods(d.paymentMethods || []);
      setSavingMsg(`Saved ${pm.name_en}`);
      setTimeout(() => setSavingMsg(""), 2000);
    }
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      setSavingMsg("Settings & SEO saved live!");
      setTimeout(() => setSavingMsg(""), 2500);
    }
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwMsg("");
    const res = await fetch("/api/admin/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pwForm),
    });
    const d = await res.json();
    if (!res.ok) {
      setPwMsg(d.error || "Failed to update password");
    } else {
      setPwMsg("Password updated successfully!");
      setPwForm({ currentPassword: "", newPassword: "" });
    }
  }

  const navItems: Array<{ id: TabId; label: string; icon: typeof LayoutDashboard; badge?: number }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "orders",
      label: "Orders & Payments",
      icon: ShoppingBag,
      badge: overview?.stats.awaitingVerification || 0,
    },
    { id: "services", label: "Services & Packages", icon: Package },
    { id: "theme", label: "Theme & Pricing", icon: Palette },
    { id: "labels", label: "Content & Labels", icon: Languages },
    { id: "portfolio", label: "Sample Websites", icon: LayoutGrid },
    { id: "payments", label: "Payment Methods", icon: CreditCard },
    {
      id: "inquiries",
      label: "Inquiries & Follow-Up",
      icon: Inbox,
      badge: overview?.stats.newInquiries || 0,
    },
    { id: "settings", label: "AI Agent & SEO", icon: Settings },
  ];

  return (
    <div data-surface="obsidian" className="flex min-h-screen bg-[#070b14]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-950 text-slate-300 lg:flex">
        <div className="flex items-center gap-2.5 border-b border-slate-800 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-white">Admin Panel</div>
            <div className="text-[11px] text-slate-400 truncate max-w-[155px]">
              {adminEmail}
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge ? (
                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-black text-slate-950">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-slate-800 p-4 text-xs">
          <div className="flex gap-2">
            <Link
              href="/en"
              target="_blank"
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-800 py-2 font-semibold text-slate-300 hover:bg-slate-900 hover:text-white"
            >
              EN Site <ExternalLink className="h-3 w-3" />
            </Link>
            <Link
              href="/ar"
              target="_blank"
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-800 py-2 font-semibold text-slate-300 hover:bg-slate-900 hover:text-white"
            >
              AR Site <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-2 font-semibold text-rose-400 hover:bg-slate-800"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden">
        {/* Mobile Nav Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <span className="font-extrabold text-slate-900">Admin Panel</span>
          <div className="flex items-center gap-2">
            <select
              value={tab}
              onChange={(e) => setTab(e.target.value as TabId)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold"
            >
              {navItems.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-200 p-1.5 text-rose-600"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        <main className="mx-auto max-w-6xl p-6">
          {savingMsg && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm">
              <Check className="h-4 w-4" /> {savingMsg}
            </div>
          )}

          {tab === "overview" && overview && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">
                  Executive Overview
                </h1>
                <p className="text-xs text-slate-500">
                  Live metrics across orders, payments, bilingual services, and inquiries.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: "Collected Revenue (USD eq.)",
                    value: `$${overview.stats.totalRevenueUsd.toLocaleString()}`,
                    accent: "text-emerald-700",
                    icon: DollarSign,
                  },
                  {
                    label: "Pending Balance (USD eq.)",
                    value: `$${overview.stats.pendingAmountUsd.toLocaleString()}`,
                    accent: "text-amber-700",
                    icon: CreditCard,
                  },
                  {
                    label: "Total Orders / Paid",
                    value: `${overview.stats.totalOrders} / ${overview.stats.paidOrders}`,
                    accent: "text-indigo-700",
                    icon: ShoppingBag,
                  },
                  {
                    label: "New Inquiries",
                    value: String(overview.stats.newInquiries),
                    accent: "text-slate-900",
                    icon: Inbox,
                  },
                ].map((kpi, idx) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>{kpi.label}</span>
                        <Icon className="h-4 w-4 text-slate-400" />
                      </div>
                      <div className={`mt-2 text-2xl font-black ${kpi.accent}`}>
                        {kpi.value}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-slate-900">
                      Recent Orders
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab("orders")}
                      className="text-xs font-bold text-indigo-600 hover:underline"
                    >
                      Manage all →
                    </button>
                  </div>
                  <div className="mt-4 divide-y divide-slate-100">
                    {overview.recentOrders.map((o) => (
                      <div
                        key={o.id}
                        className="flex items-center justify-between py-2.5 text-xs"
                      >
                        <div>
                          <div className="font-bold text-slate-900">
                            {o.order_number} — {o.customer_name}
                          </div>
                          <div className="text-slate-500">
                            {o.service_title_snapshot} ({o.payment_method_code})
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-extrabold text-slate-900">
                            {o.amount} {o.currency}
                          </div>
                          <div className="text-[11px] font-bold uppercase text-indigo-600">
                            {o.payment_status.replace(/_/g, " ")}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-slate-900">
                      Recent Contact Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab("inquiries")}
                      className="text-xs font-bold text-indigo-600 hover:underline"
                    >
                      View inbox →
                    </button>
                  </div>
                  <div className="mt-4 divide-y divide-slate-100">
                    {overview.recentInquiries.map((inq) => (
                      <div key={inq.id} className="py-2.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">
                            {inq.name} ({inq.email})
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase">
                            {inq.status}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-slate-600">
                          {inq.message}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === "orders" && <AdminOrdersTab onMutated={loadOverview} />}
          {tab === "services" && <AdminServicesTab onMutated={loadOverview} />}
          {tab === "labels" && <AdminLabelsTab />}
          {tab === "portfolio" && <AdminPortfolioTab onMutated={loadOverview} />}

          {tab === "payments" && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Payment Methods Configuration
                </h2>
                <p className="text-xs text-slate-500">
                  Configure PayPal, Visa / Credit Card, CliQ, Bank Transfer, and eFAWATEERcom instructions & account details.
                </p>
              </div>
              <div className="space-y-4">
                {paymentMethods.map((pm, idx) => (
                  <div
                    key={pm.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 font-mono text-xs font-bold text-indigo-700">
                          {pm.code}
                        </span>
                        <span className="font-extrabold text-slate-900">
                          {pm.name_en} / {pm.name_ar}
                        </span>
                      </div>
                      <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                        <input
                          type="checkbox"
                          checked={pm.is_enabled}
                          onChange={(e) => {
                            const next = [...paymentMethods];
                            next[idx] = { ...pm, is_enabled: e.target.checked };
                            setPaymentMethods(next);
                          }}
                        />
                        Enabled at Checkout
                      </label>
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">
                          Instructions (English)
                        </label>
                        <textarea
                          rows={2}
                          value={pm.instructions_en}
                          onChange={(e) => {
                            const next = [...paymentMethods];
                            next[idx] = { ...pm, instructions_en: e.target.value };
                            setPaymentMethods(next);
                          }}
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500">
                          Instructions (Arabic)
                        </label>
                        <textarea
                          rows={2}
                          dir="rtl"
                          value={pm.instructions_ar}
                          onChange={(e) => {
                            const next = [...paymentMethods];
                            next[idx] = { ...pm, instructions_ar: e.target.value };
                            setPaymentMethods(next);
                          }}
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                      {Object.entries(pm.account_details || {}).map(([k, v]) => (
                        <div key={k}>
                          <label className="block text-[11px] font-bold uppercase text-slate-500">
                            {k.replace(/_/g, " ")}
                          </label>
                          <input
                            type="text"
                            value={v}
                            onChange={(e) => {
                              const next = [...paymentMethods];
                              next[idx] = {
                                ...pm,
                                account_details: {
                                  ...pm.account_details,
                                  [k]: e.target.value,
                                },
                              };
                              setPaymentMethods(next);
                            }}
                            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => savePaymentMethod(paymentMethods[idx])}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                      >
                        <Save className="h-3.5 w-3.5" /> Save {pm.name_en}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "theme" && settings && (
            <AdminThemePricingTab
              settings={settings}
              onChange={setSettings}
              onSave={saveSettings}
            />
          )}

          {tab === "inquiries" && (
            <AdminInquiriesTab
              inquiries={inquiries}
              onRefresh={async () => {
                await loadInquiries();
                await loadOverview();
              }}
            />
          )}

          {tab === "settings" && settings && (
            <div className="space-y-6">
              <form
                onSubmit={saveSettings}
                className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      AI Agent, Contact & SEO Settings
                    </h2>
                    <p className="text-xs text-slate-500">
                      Configure your bilingual AI Agent, custom knowledge, contact info, canonical domain, and SEO meta tags.
                    </p>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    <Save className="h-4 w-4" /> Save Settings
                  </button>
                </div>

                {/* AI Agent Configuration */}
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-950">
                    <Bot className="h-4 w-4 text-indigo-600" />
                    <span>Bilingual AI Agent Configuration</span>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-600">
                        AI Agent Name (English)
                      </label>
                      <input
                        type="text"
                        value={settings.ai_agent_name_en}
                        onChange={(e) =>
                          setSettings({ ...settings, ai_agent_name_en: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600">
                        AI Agent Name (Arabic)
                      </label>
                      <input
                        type="text"
                        dir="rtl"
                        value={settings.ai_agent_name_ar}
                        onChange={(e) =>
                          setSettings({ ...settings, ai_agent_name_ar: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600">
                        Welcome Message (English)
                      </label>
                      <textarea
                        rows={2}
                        value={settings.ai_welcome_en}
                        onChange={(e) =>
                          setSettings({ ...settings, ai_welcome_en: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600">
                        Welcome Message (Arabic)
                      </label>
                      <textarea
                        rows={2}
                        dir="rtl"
                        value={settings.ai_welcome_ar}
                        onChange={(e) =>
                          setSettings({ ...settings, ai_welcome_ar: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-600">
                        Custom Business Knowledge & Special Policies (used by the AI Agent)
                      </label>
                      <textarea
                        rows={3}
                        value={settings.ai_custom_knowledge}
                        onChange={(e) =>
                          setSettings({ ...settings, ai_custom_knowledge: e.target.value })
                        }
                        placeholder="Add custom guarantees, SLA, office hours, hosting policies, or FAQs..."
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-600">
                      Public Contact Phone
                    </label>
                    <input
                      type="text"
                      value={settings.contact_phone}
                      onChange={(e) =>
                        setSettings({ ...settings, contact_phone: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={settings.contact_email}
                      onChange={(e) =>
                        setSettings({ ...settings, contact_email: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-600">
                      Canonical Site URL (for Sitemap & SEO)
                    </label>
                    <input
                      type="url"
                      value={settings.seo_site_url}
                      onChange={(e) =>
                        setSettings({ ...settings, seo_site_url: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">
                      SEO Meta Title (English)
                    </label>
                    <input
                      type="text"
                      value={settings.seo_title_en}
                      onChange={(e) =>
                        setSettings({ ...settings, seo_title_en: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">
                      SEO Meta Title (Arabic)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settings.seo_title_ar}
                      onChange={(e) =>
                        setSettings({ ...settings, seo_title_ar: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">
                      SEO Meta Description (English)
                    </label>
                    <textarea
                      rows={2}
                      value={settings.seo_description_en}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          seo_description_en: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">
                      SEO Meta Description (Arabic)
                    </label>
                    <textarea
                      rows={2}
                      dir="rtl"
                      value={settings.seo_description_ar}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          seo_description_ar: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">
                      SEO Keywords (English)
                    </label>
                    <input
                      type="text"
                      value={settings.seo_keywords_en}
                      onChange={(e) =>
                        setSettings({ ...settings, seo_keywords_en: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">
                      SEO Keywords (Arabic)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settings.seo_keywords_ar}
                      onChange={(e) =>
                        setSettings({ ...settings, seo_keywords_ar: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </form>

              <form
                onSubmit={changePassword}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-base font-extrabold text-slate-900">
                  Change Admin Password
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <input
                    type="password"
                    required
                    placeholder="Current password"
                    value={pwForm.currentPassword}
                    onChange={(e) =>
                      setPwForm({ ...pwForm, currentPassword: e.target.value })
                    }
                    className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="password"
                    required
                    minLength={8}
                    placeholder="New password (min 8 chars)"
                    value={pwForm.newPassword}
                    onChange={(e) =>
                      setPwForm({ ...pwForm, newPassword: e.target.value })
                    }
                    className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                {pwMsg && (
                  <p className="mt-2 text-xs font-bold text-indigo-700">{pwMsg}</p>
                )}
                <button
                  type="submit"
                  className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                >
                  Update Password
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
