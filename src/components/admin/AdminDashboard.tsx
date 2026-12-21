"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Clock,
  CreditCard,
  DollarSign,
  Inbox,
  Languages,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  Palette,
  RefreshCw,
  Save,
  Settings,
  ShoppingBag,
  Sparkles,
  X,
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

const TAB_META: Record<TabId, { title: string; subtitle: string }> = {
  overview: {
    title: "Overview",
    subtitle: "Live snapshot of revenue, orders, AI Agent prospects, and storefront status",
  },
  orders: {
    title: "Orders & Payments",
    subtitle: "Track client orders, verify transfers, and record payment transactions",
  },
  services: {
    title: "Services & Packages",
    subtitle: "Manage website, mobile app, and domain service offerings and pricing",
  },
  theme: {
    title: "Theme & Pricing",
    subtitle: "Customize surface mode, brand palette, container width, and global discounts",
  },
  labels: {
    title: "Content & Labels",
    subtitle: "Edit bilingual English & Arabic copy, legal disclaimers, and line display",
  },
  portfolio: {
    title: "Sample Websites",
    subtitle: "Manage interactive showcase demos, photography, and industry highlights",
  },
  payments: {
    title: "Payment Methods",
    subtitle: "Configure PayPal, Visa/Credit Card, CliQ, Bank Transfer, and eFAWATEERcom",
  },
  inquiries: {
    title: "Inquiries & CRM",
    subtitle: "Review AI Agent transcripts, contact form leads, and schedule follow-ups",
  },
  settings: {
    title: "AI Agent & SEO",
    subtitle: "Configure bilingual AI Assistant knowledge, SEO metadata, and admin security",
  },
};

function orderStatusBadge(status: string) {
  switch (status) {
    case "paid":
      return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20";
    case "partially_paid":
      return "bg-blue-50 text-blue-700 ring-1 ring-blue-600/20";
    case "awaiting_verification":
      return "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";
    case "cancelled":
    case "refunded":
      return "bg-rose-50 text-rose-700 ring-1 ring-rose-600/20";
    default:
      return "bg-slate-100 text-slate-700 ring-1 ring-slate-600/15";
  }
}

export function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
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

  async function handleRefreshAll() {
    setRefreshing(true);
    await Promise.all([
      loadOverview(),
      loadPayments(),
      loadInquiries(),
      loadSettings(),
    ]);
    setRefreshing(false);
  }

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
      setTimeout(() => setSavingMsg(""), 2500);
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
      setSavingMsg("Settings saved live");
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

  const sidebarSections: Array<{
    title: string;
    items: Array<{
      id: TabId;
      label: string;
      icon: typeof LayoutDashboard;
      badge?: number;
    }>;
  }> = [
    {
      title: "Workspace",
      items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }],
    },
    {
      title: "Commerce",
      items: [
        {
          id: "orders",
          label: "Orders & Payments",
          icon: ShoppingBag,
          badge: overview?.stats.awaitingVerification || 0,
        },
        { id: "services", label: "Services", icon: Package },
        { id: "payments", label: "Payment Methods", icon: CreditCard },
      ],
    },
    {
      title: "Storefront CMS",
      items: [
        { id: "theme", label: "Theme & Pricing", icon: Palette },
        { id: "labels", label: "Content & Labels", icon: Languages },
        { id: "portfolio", label: "Sample Websites", icon: LayoutGrid },
      ],
    },
    {
      title: "CRM & AI",
      items: [
        {
          id: "inquiries",
          label: "Inquiries & CRM",
          icon: Inbox,
          badge: overview?.stats.newInquiries || 0,
        },
        { id: "settings", label: "AI Agent & SEO", icon: Settings },
      ],
    },
  ];

  function selectTab(next: TabId) {
    setTab(next);
    setMobileNavOpen(false);
  }

  const meta = TAB_META[tab];

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* Executive Dark Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800/80 bg-[#0B1222] text-slate-200 transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <button
            type="button"
            onClick={() => selectTab("overview")}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D63FF] text-white shadow-md shadow-blue-600/30">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold leading-tight text-white">
                DigitalCraft
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Admin Console
              </div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Grouped Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {sidebarSections.map((section) => (
            <div key={section.title}>
              <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {section.title}
              </div>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[#1D63FF] text-white shadow-md shadow-blue-600/25"
                          : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 ${
                            active ? "text-white" : "text-slate-400"
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      {item.badge ? (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-amber-400/15 text-amber-300"
                          }`}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Storefront Links + User Profile */}
        <div className="border-t border-white/10 p-3 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/en"
              target="_blank"
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[11px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <span>EN Site</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <Link
              href="/ar"
              target="_blank"
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[11px] font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <span>AR Site</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] px-3 py-2.5">
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-white">
                Administrator
              </div>
              <div className="truncate text-[10px] text-slate-400">
                {adminEmail}
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact Sticky Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">
                {meta.title}
              </h1>
              <p className="hidden truncate text-xs text-slate-500 sm:block">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {savingMsg && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
                <Check className="h-3.5 w-3.5" />
                {savingMsg}
              </span>
            )}
            <button
              type="button"
              onClick={handleRefreshAll}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => selectTab("theme")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D63FF] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#1552db]"
            >
              <Palette className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Customize Site</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-8">
          {/* OVERVIEW */}
          {tab === "overview" && overview && (
            <div className="space-y-6">
              {/* Executive KPI Cards */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => selectTab("orders")}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Collected Revenue
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <DollarSign className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                    ${overview.stats.totalRevenueUsd.toLocaleString()}
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium text-emerald-600">
                    {overview.stats.paidOrders} paid of {overview.stats.totalOrders} orders
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("orders")}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Pending Balance
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <Clock className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                    ${overview.stats.pendingAmountUsd.toLocaleString()}
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium text-amber-600">
                    {overview.stats.awaitingVerification} awaiting verification
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("inquiries")}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      New AI &amp; Contact Leads
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#1D63FF]">
                      <Inbox className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                    {overview.stats.newInquiries}
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium text-slate-500">
                    {overview.stats.totalInquiries} total inquiries logged
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("portfolio")}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Live Catalog
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Package className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                    {overview.stats.activeServices} / {overview.stats.activePortfolio}
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium text-slate-500">
                    Active services &amp; sample websites
                  </div>
                </button>
              </div>

              {/* Operational Two-Column Grid */}
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Recent Orders Table */}
                <div className="rounded-2xl border border-slate-200/90 bg-white shadow-xs lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-950">
                        Recent Orders &amp; Payments
                      </h2>
                      <p className="text-xs text-slate-500">
                        Latest storefront orders across all payment gateways
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectTab("orders")}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1D63FF] hover:underline"
                    >
                      <span>View All</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        <tr>
                          <th className="px-6 py-3">Order</th>
                          <th className="px-4 py-3">Client</th>
                          <th className="px-4 py-3">Amount</th>
                          <th className="px-4 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {overview.recentOrders.slice(0, 5).map((ord) => (
                          <tr
                            key={ord.id}
                            className="transition hover:bg-slate-50/80"
                          >
                            <td className="px-6 py-3.5">
                              <div className="font-mono font-bold text-slate-900">
                                {ord.order_number}
                              </div>
                              <div className="text-[11px] text-slate-500">
                                {ord.service_title_snapshot}
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="font-semibold text-slate-800">
                                {ord.customer_name}
                              </div>
                              <div className="text-[11px] uppercase text-slate-400">
                                {ord.payment_method_code}
                              </div>
                            </td>
                            <td className="px-4 py-3.5 font-extrabold text-slate-950">
                              {ord.amount} {ord.currency}
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold capitalize ${orderStatusBadge(
                                  ord.payment_status,
                                )}`}
                              >
                                {ord.payment_status.replace(/_/g, " ")}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {overview.recentOrders.length === 0 && (
                          <tr>
                            <td
                              colSpan={4}
                              className="px-6 py-8 text-center text-xs text-slate-400"
                            >
                              No orders yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Recent AI Agent & Contact Inquiries */}
                <div className="rounded-2xl border border-slate-200/90 bg-white shadow-xs lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-950">
                        Latest AI &amp; Contact Leads
                      </h2>
                      <p className="text-xs text-slate-500">
                        Recent prospects captured for follow-up
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectTab("inquiries")}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1D63FF] hover:underline"
                    >
                      <span>Open CRM</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {overview.recentInquiries.slice(0, 5).map((inq) => (
                      <button
                        key={inq.id}
                        type="button"
                        onClick={() => selectTab("inquiries")}
                        className="block w-full px-6 py-3.5 text-left transition hover:bg-slate-50/80"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-bold text-slate-900">
                            {inq.name}
                          </span>
                          <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase text-[#1D63FF]">
                            {inq.status.replace(/_/g, " ")}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate text-[11px] text-slate-400">
                          {inq.email}
                        </div>
                        <p className="mt-1.5 line-clamp-1 text-xs text-slate-600">
                          {inq.message}
                        </p>
                      </button>
                    ))}
                    {overview.recentInquiries.length === 0 && (
                      <div className="px-6 py-8 text-center text-xs text-slate-400">
                        No inquiries yet.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Workspace Shortcuts */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    id: "theme" as TabId,
                    icon: Palette,
                    title: "Theme & Pricing",
                    desc: "Colors, surface mode, discounts & promo banner",
                    accent: "bg-blue-50 text-[#1D63FF]",
                  },
                  {
                    id: "labels" as TabId,
                    icon: Languages,
                    title: "Content & Labels",
                    desc: "Edit EN/AR headlines, disclaimers & line display",
                    accent: "bg-indigo-50 text-indigo-600",
                  },
                  {
                    id: "portfolio" as TabId,
                    icon: LayoutGrid,
                    title: "Sample Websites",
                    desc: "Update live interactive demos & imagery",
                    accent: "bg-emerald-50 text-emerald-600",
                  },
                  {
                    id: "settings" as TabId,
                    icon: Bot,
                    title: "AI Agent & SEO",
                    desc: "Tune AI business knowledge, meta tags & password",
                    accent: "bg-amber-50 text-amber-600",
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => selectTab(card.id)}
                      className="group flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 text-left shadow-xs transition hover:border-blue-300 hover:shadow-md"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1 text-xs font-extrabold text-slate-950 group-hover:text-[#1D63FF]">
                          <span>{card.title}</span>
                          <ArrowRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                          {card.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "orders" && <AdminOrdersTab onMutated={loadOverview} />}
          {tab === "services" && <AdminServicesTab onMutated={loadOverview} />}
          {tab === "labels" && <AdminLabelsTab />}
          {tab === "portfolio" && <AdminPortfolioTab onMutated={loadOverview} />}

          {tab === "payments" && (
            <div className="space-y-4">
              {paymentMethods.map((pm, idx) => (
                <div
                  key={pm.id}
                  className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-mono text-xs font-bold text-[#1D63FF]">
                        {pm.code}
                      </span>
                      <span className="text-sm font-extrabold text-slate-950">
                        {pm.name_en} / {pm.name_ar}
                      </span>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={pm.is_enabled}
                        onChange={(e) => {
                          const next = [...paymentMethods];
                          next[idx] = { ...pm, is_enabled: e.target.checked };
                          setPaymentMethods(next);
                        }}
                        className="h-4 w-4 rounded border-slate-300 text-[#1D63FF]"
                      />
                      Enabled at Checkout
                    </label>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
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
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs outline-none focus:border-[#1D63FF] focus:bg-white"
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
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs outline-none focus:border-[#1D63FF] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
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
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs outline-none focus:border-[#1D63FF] focus:bg-white"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => savePaymentMethod(paymentMethods[idx])}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D63FF] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#1552db]"
                    >
                      <Save className="h-3.5 w-3.5" /> Save {pm.name_en}
                    </button>
                  </div>
                </div>
              ))}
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
                className="space-y-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-950">
                      AI Agent, Contact &amp; SEO Configuration
                    </h2>
                    <p className="text-xs text-slate-500">
                      Changes publish immediately across both EN &amp; AR storefronts.
                    </p>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1D63FF] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#1552db]"
                  >
                    <Save className="h-4 w-4" /> Save Settings
                  </button>
                </div>

                {/* AI Agent Configuration */}
                <div className="space-y-4 rounded-xl border border-blue-100 bg-blue-50/40 p-5">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-slate-950">
                    <Bot className="h-4 w-4 text-[#1D63FF]" />
                    <span>Bilingual AI Agent Configuration</span>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        AI Agent Name (English)
                      </label>
                      <input
                        type="text"
                        value={settings.ai_agent_name_en}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            ai_agent_name_en: e.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#1D63FF]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        AI Agent Name (Arabic)
                      </label>
                      <input
                        type="text"
                        dir="rtl"
                        value={settings.ai_agent_name_ar}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            ai_agent_name_ar: e.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#1D63FF]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        Welcome Message (English)
                      </label>
                      <textarea
                        rows={2}
                        value={settings.ai_welcome_en}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            ai_welcome_en: e.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#1D63FF]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600">
                        Welcome Message (Arabic)
                      </label>
                      <textarea
                        rows={2}
                        dir="rtl"
                        value={settings.ai_welcome_ar}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            ai_welcome_ar: e.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#1D63FF]"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600">
                        Custom Business Knowledge &amp; Policies (used by AI Agent)
                      </label>
                      <textarea
                        rows={3}
                        value={settings.ai_custom_knowledge}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            ai_custom_knowledge: e.target.value,
                          })
                        }
                        placeholder="Add custom guarantees, SLA, office hours, hosting policies, or FAQs..."
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#1D63FF]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Public Contact Phone
                    </label>
                    <input
                      type="text"
                      value={settings.contact_phone}
                      onChange={(e) =>
                        setSettings({ ...settings, contact_phone: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={settings.contact_email}
                      onChange={(e) =>
                        setSettings({ ...settings, contact_email: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600">
                      Canonical Site URL (for Sitemap &amp; SEO)
                    </label>
                    <input
                      type="url"
                      value={settings.seo_site_url}
                      onChange={(e) =>
                        setSettings({ ...settings, seo_site_url: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      SEO Meta Title (English)
                    </label>
                    <input
                      type="text"
                      value={settings.seo_title_en}
                      onChange={(e) =>
                        setSettings({ ...settings, seo_title_en: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      SEO Meta Title (Arabic)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settings.seo_title_ar}
                      onChange={(e) =>
                        setSettings({ ...settings, seo_title_ar: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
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
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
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
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      SEO Keywords (English)
                    </label>
                    <input
                      type="text"
                      value={settings.seo_keywords_en}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          seo_keywords_en: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      SEO Keywords (Arabic)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={settings.seo_keywords_ar}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          seo_keywords_ar: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs outline-none focus:border-[#1D63FF] focus:bg-white"
                    />
                  </div>
                </div>
              </form>

              <form
                onSubmit={changePassword}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs"
              >
                <h3 className="text-sm font-extrabold text-slate-950">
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
                    className="rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#1D63FF] focus:bg-white"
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
                    className="rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm outline-none focus:border-[#1D63FF] focus:bg-white"
                  />
                </div>
                {pwMsg && (
                  <p className="mt-2.5 text-xs font-bold text-[#1D63FF]">
                    {pwMsg}
                  </p>
                )}
                <button
                  type="submit"
                  className="mt-4 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800"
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
