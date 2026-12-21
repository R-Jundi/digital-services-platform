"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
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
  Play,
  Rocket,
  Save,
  Settings,
  ShoppingBag,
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

const STARFIELD_BG =
  "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1800&q=80";
const HERO_VISUAL_IMG =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80";
const DARK_SECTION_IMG =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80";

const GRID_CARD_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
};

export function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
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

  const navItems: Array<{
    id: TabId;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "orders",
      label: "Orders & Payments",
      icon: ShoppingBag,
      badge: overview?.stats.awaitingVerification || 0,
    },
    { id: "services", label: "Services", icon: Package },
    { id: "theme", label: "Theme & Pricing", icon: Palette },
    { id: "labels", label: "Content & Labels", icon: Languages },
    { id: "portfolio", label: "Sample Websites", icon: LayoutGrid },
    { id: "payments", label: "Payment Methods", icon: CreditCard },
    {
      id: "inquiries",
      label: "Inquiries & CRM",
      icon: Inbox,
      badge: overview?.stats.newInquiries || 0,
    },
    { id: "settings", label: "AI Agent & SEO", icon: Settings },
  ];

  const menuGroups: Array<{
    key: string;
    label: string;
    items: Array<{ id: TabId; label: string; desc: string }>;
  }> = [
    {
      key: "cms",
      label: "Website CMS",
      items: [
        { id: "theme", label: "Theme & Pricing", desc: "Colors, layout, discounts & promo" },
        { id: "labels", label: "Content & Labels", desc: "Bilingual EN/AR copy & line control" },
        { id: "portfolio", label: "Sample Websites", desc: "Manage showcase demos & images" },
      ],
    },
    {
      key: "commerce",
      label: "Commerce",
      items: [
        { id: "orders", label: "Orders & Payments", desc: "Track invoices & verify transfers" },
        { id: "services", label: "Services & Packages", desc: "Websites, mobile apps & domains" },
        { id: "payments", label: "Payment Methods", desc: "PayPal, Visa, CliQ, Bank, eFAWATEERcom" },
      ],
    },
    {
      key: "crm",
      label: "AI & Leads",
      items: [
        { id: "inquiries", label: "Inquiries & Follow-Up", desc: "AI Agent prospects & contact inbox" },
        { id: "settings", label: "AI Agent & SEO", desc: "AI knowledge, meta tags & password" },
      ],
    },
  ];

  function selectTab(next: TabId) {
    setTab(next);
    setOpenMenu(null);
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Sprocket Rocket Cosmic Hero + Floating White Pill Navbar */}
      <div
        className="relative bg-[#050914] bg-cover bg-center text-white"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(5, 11, 26, 0.72) 0%, rgba(5, 11, 26, 0.88) 78%, #050914 100%), url('${STARFIELD_BG}')`,
        }}
      >
        {/* Floating White Pill Top Navigation */}
        <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6">
          <header className="relative z-30 flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-2.5 text-slate-900 shadow-2xl sm:px-6">
            <button
              type="button"
              onClick={() => selectTab("overview")}
              className="flex shrink-0 items-center gap-2.5 text-left"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D63FF] text-white shadow-sm">
                <Rocket className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-black tracking-tight text-slate-950 whitespace-nowrap">
                  DigitalCraft <span className="text-[#1D63FF]">Admin</span>
                </div>
                <div className="text-[10px] font-semibold text-slate-500 truncate max-w-[150px]">
                  {adminEmail}
                </div>
              </div>
            </button>

            {/* Desktop Grouped Dropdown Nav (Sprocket Rocket Style) */}
            <nav className="hidden items-center gap-1 lg:flex">
              <button
                type="button"
                onClick={() => selectTab("overview")}
                className={`rounded-lg px-3 py-2 text-sm font-bold whitespace-nowrap transition ${
                  tab === "overview"
                    ? "text-[#1D63FF]"
                    : "text-slate-700 hover:text-[#1D63FF]"
                }`}
              >
                Overview
              </button>

              {menuGroups.map((group) => {
                const isGroupActive = group.items.some((i) => i.id === tab);
                const isOpen = openMenu === group.key;
                return (
                  <div key={group.key} className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenMenu(isOpen ? null : group.key)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-bold whitespace-nowrap transition ${
                        isGroupActive || isOpen
                          ? "text-[#1D63FF]"
                          : "text-slate-700 hover:text-[#1D63FF]"
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-2xl">
                        {group.items.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectTab(item.id)}
                            className={`flex w-full flex-col rounded-lg px-3 py-2.5 text-left transition ${
                              tab === item.id
                                ? "bg-[#1D63FF]/10 text-[#1D63FF]"
                                : "hover:bg-slate-50 text-slate-900"
                            }`}
                          >
                            <span className="text-xs font-extrabold">{item.label}</span>
                            <span className="text-[11px] text-slate-500">{item.desc}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/en"
                target="_blank"
                className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#1D63FF] hover:text-[#1D63FF] whitespace-nowrap"
              >
                EN <ExternalLink className="h-3 w-3" />
              </Link>
              <Link
                href="/ar"
                target="_blank"
                className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#1D63FF] hover:text-[#1D63FF] whitespace-nowrap"
              >
                AR <ExternalLink className="h-3 w-3" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D63FF] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#1552db] whitespace-nowrap"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </header>
        </div>

        {/* Hero Section (Full on Overview, Compact on Sub-tabs) */}
        {tab === "overview" ? (
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-6">
              <h1 className="text-5xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl">
                Great.
                <br />
                Control.
                <br />
                Instantly.
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-200/90">
                Manage your bilingual storefront, customize themes and line
                layouts, update services &amp; sample websites, and follow up on
                AI Agent prospects and payments — all live without touching code.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => selectTab("theme")}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D63FF] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#1552db]"
                >
                  Customize Site
                </button>
                <button
                  type="button"
                  onClick={() => selectTab("orders")}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <span>Orders &amp; Payments</span>
                  <Play className="h-3 w-3 fill-current" />
                </button>
              </div>
            </div>

            {/* Right Rounded Cosmic Command Card */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl">
                <img
                  src={HERO_VISUAL_IMG}
                  alt="DigitalCraft Command Overview"
                  className="h-72 w-full object-cover opacity-55 sm:h-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/55 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/15 bg-slate-950/80 p-3.5 backdrop-blur-md">
                    <div className="text-[11px] font-semibold text-slate-300">
                      Collected Revenue
                    </div>
                    <div className="mt-1 text-2xl font-black text-white">
                      ${(overview?.stats.totalRevenueUsd ?? 0).toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-slate-950/80 p-3.5 backdrop-blur-md">
                    <div className="text-[11px] font-semibold text-slate-300">
                      Orders / Paid
                    </div>
                    <div className="mt-1 text-2xl font-black text-[#60a5fa]">
                      {overview?.stats.totalOrders ?? 0} / {overview?.stats.paidOrders ?? 0}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-slate-950/80 p-3.5 backdrop-blur-md">
                    <div className="text-[11px] font-semibold text-slate-300">
                      Pending Balance
                    </div>
                    <div className="mt-1 text-xl font-black text-amber-300">
                      ${(overview?.stats.pendingAmountUsd ?? 0).toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-slate-950/80 p-3.5 backdrop-blur-md">
                    <div className="text-[11px] font-semibold text-slate-300">
                      New AI / Contact Leads
                    </div>
                    <div className="mt-1 text-xl font-black text-emerald-300">
                      {overview?.stats.newInquiries ?? 0}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#60a5fa]">
                Admin Command Center
              </span>
              <h1 className="mt-1 text-3xl font-black tracking-tight text-white">
                {navItems.find((n) => n.id === tab)?.label}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => selectTab("overview")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              ← Back to Overview
            </button>
          </div>
        )}
      </div>

      {/* Sprocket Rocket Rounded Module Pill Strip */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-[#f4f6fa] px-4 py-3.5 border border-slate-200/70">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition whitespace-nowrap ${
                  active
                    ? "bg-[#1D63FF] text-white shadow-sm"
                    : "bg-white text-slate-700 hover:text-[#1D63FF] border border-slate-200/80"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                {item.badge ? (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                      active
                        ? "bg-white text-[#1D63FF]"
                        : "bg-amber-400 text-slate-950"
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

      {/* Main Content Area */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {savingMsg && (
          <div className="mb-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm">
            <Check className="h-4 w-4" /> {savingMsg}
          </div>
        )}

        {tab === "overview" && overview && (
          <div className="space-y-14">
            {/* Sprocket Rocket 3-Column Grid-Paper Feature Cards */}
            <section>
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Pick a module. Tweak it for your brand. Launch instantly.
                </h2>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {[
                  {
                    icon: Palette,
                    title: "Style to your brand with built-in theme settings.",
                    desc: "Switch surface themes, brand colors, container width, card grids, and global discounts in one click.",
                    target: "theme" as TabId,
                    cta: "Open Theme & Pricing",
                  },
                  {
                    icon: Languages,
                    title: "Bilingual EN / AR labels with exact line control.",
                    desc: "Edit any English or Arabic headline, legal disclaimer, and choose 1-line, 2-line, or manual breaks.",
                    target: "labels" as TabId,
                    cta: "Open Content & Labels",
                  },
                  {
                    icon: LayoutGrid,
                    title: "Real sample websites & services ready to sell.",
                    desc: "Update showcase photography, live interactive demo pages, service packages, and pricing anytime.",
                    target: "portfolio" as TabId,
                    cta: "Manage Sample Websites",
                  },
                ].map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={i}
                      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
                    >
                      <div
                        className="flex h-40 items-center justify-center border-b border-slate-100 bg-[#f8fafc]"
                        style={GRID_CARD_STYLE}
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1D63FF] text-white shadow-lg">
                          <Icon className="h-8 w-8" />
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="text-lg font-extrabold text-slate-950">
                            {card.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                            {card.desc}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectTab(card.target)}
                          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1D63FF] hover:underline"
                        >
                          <span>{card.cta}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Sprocket Rocket High-Contrast Jet-Black Split Activity Section */}
            <section className="overflow-hidden rounded-3xl bg-[#0a0d14] text-white shadow-2xl">
              <div className="grid items-center gap-8 p-8 lg:grid-cols-12 lg:p-12">
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={DARK_SECTION_IMG}
                      alt="Live Orders and Analytics"
                      className="h-80 w-full object-cover"
                    />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                        <span>Active Services</span>
                        <Package className="h-3.5 w-3.5 text-[#1D63FF]" />
                      </div>
                      <div className="mt-1 text-2xl font-black text-white">
                        {overview.stats.activeServices}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                        <span>Live Demos</span>
                        <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                      </div>
                      <div className="mt-1 text-2xl font-black text-white">
                        {overview.stats.activePortfolio}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#60a5fa]">
                    Real-Time Operations
                  </span>
                  <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                    Recent Orders &amp; AI Agent Inquiries.
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Latest client activity across checkout orders and prospect
                    follow-ups:
                  </p>

                  {/* Blue Left-Bar Highlight Items (Sprocket Rocket Signature) */}
                  <div className="mt-6 space-y-4">
                    {overview.recentOrders.slice(0, 3).map((o) => (
                      <div
                        key={o.id}
                        className="border-l-4 border-[#1D63FF] pl-4 py-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-white">
                          <span>
                            {o.order_number} — {o.customer_name}
                          </span>
                          <span className="text-[#60a5fa]">
                            {o.amount} {o.currency} ({o.payment_status.replace(/_/g, " ")})
                          </span>
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">
                          {o.service_title_snapshot} • {o.payment_method_code}
                        </div>
                      </div>
                    ))}

                    {overview.recentInquiries.slice(0, 2).map((inq) => (
                      <div
                        key={inq.id}
                        className="border-l-4 border-emerald-400 pl-4 py-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-white">
                          <span>
                            {inq.name} ({inq.email})
                          </span>
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                            {inq.status}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-300">
                          {inq.message}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => selectTab("orders")}
                      className="rounded-lg bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-slate-100"
                    >
                      Manage All Orders
                    </button>
                    <button
                      type="button"
                      onClick={() => selectTab("inquiries")}
                      className="rounded-lg bg-[#1D63FF] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#1552db]"
                    >
                      Open Inquiries &amp; CRM
                    </button>
                  </div>
                </div>
              </div>
            </section>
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
                Configure PayPal, Visa / Credit Card, CliQ, Bank Transfer, and
                eFAWATEERcom instructions &amp; account details.
              </p>
            </div>
            <div className="space-y-4">
              {paymentMethods.map((pm, idx) => (
                <div
                  key={pm.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="rounded-lg bg-[#1D63FF]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#1D63FF]">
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
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D63FF] px-4 py-2 text-xs font-bold text-white hover:bg-[#1552db]"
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
              className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    AI Agent, Contact &amp; SEO Settings
                  </h2>
                  <p className="text-xs text-slate-500">
                    Configure your bilingual AI Agent, custom knowledge, contact
                    info, canonical domain, and SEO meta tags.
                  </p>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D63FF] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1552db]"
                >
                  <Save className="h-4 w-4" /> Save Settings
                </button>
              </div>

              {/* AI Agent Configuration */}
              <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4 space-y-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-950">
                  <Bot className="h-4 w-4 text-[#1D63FF]" />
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
                      Custom Business Knowledge &amp; Special Policies (used by the AI Agent)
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
                    Canonical Site URL (for Sitemap &amp; SEO)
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
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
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
                <p className="mt-2 text-xs font-bold text-[#1D63FF]">{pwMsg}</p>
              )}
              <button
                type="submit"
                className="mt-4 rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                Update Password
              </button>
            </form>
          </div>
        )}
      </main>

      {/* Clean Sprocket Rocket Style Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-[#f8fafc] py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <Rocket className="h-4 w-4 text-[#1D63FF]" />
            <span>DigitalCraft Admin Portal</span>
          </div>
          <span>© {new Date().getFullYear()} DigitalCraft Studio. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
