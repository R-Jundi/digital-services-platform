"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CreditCard,
  Languages,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@digitalcraft.jo");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
      } else {
        router.refresh();
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-[#F8FAFC] text-slate-900 lg:grid-cols-12">
      {/* Left Executive Brand Panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#0B1222] p-12 text-white lg:col-span-5 lg:flex">
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, #1D63FF 0%, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #B8925A 0%, transparent 70%)",
          }}
        />

        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D63FF] text-white shadow-lg shadow-blue-600/30">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-extrabold tracking-tight text-white">
              DigitalCraft
            </div>
            <div className="text-[11px] font-medium text-slate-400">
              Admin Console
            </div>
          </div>
        </div>

        <div className="relative space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-blue-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protected Workspace
          </span>
          <h1 className="text-3xl font-black leading-tight tracking-tight text-white xl:text-4xl">
            Manage your storefront, payments, and AI leads from one console.
          </h1>
          <p className="text-sm leading-relaxed text-slate-400">
            Update bilingual EN &amp; AR copy, adjust themes and pricing, verify
            client transfers, and follow up on AI Agent inquiries in real time.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <Languages className="h-4 w-4 shrink-0 text-blue-400" />
              <span className="text-xs font-semibold text-slate-200">
                Live Bilingual CMS &amp; Per-Label Line Controls
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <CreditCard className="h-4 w-4 shrink-0 text-emerald-400" />
              <span className="text-xs font-semibold text-slate-200">
                Orders &amp; Multi-Gateway Payment Tracking
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <Bot className="h-4 w-4 shrink-0 text-amber-400" />
              <span className="text-xs font-semibold text-slate-200">
                AI Agent Prospect Capture &amp; Follow-Up CRM
              </span>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-between text-xs text-slate-500">
          <span>© {new Date().getFullYear()} DigitalCraft Studio</span>
          <div className="flex items-center gap-4">
            <Link href="/en" className="text-slate-400 transition hover:text-white">
              EN Site
            </Link>
            <Link href="/ar" className="text-slate-400 transition hover:text-white">
              AR Site
            </Link>
          </div>
        </div>
      </aside>

      {/* Right Sign-In Form Surface */}
      <main className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D63FF] text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-sm font-extrabold text-slate-950">
              DigitalCraft Admin
            </span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/en"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <span>Live Site (EN)</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
            <Link
              href="/ar"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <span>العربية</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
          </div>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-xl shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1D63FF]">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-950">
                  Sign in to Admin
                </h2>
                <p className="text-xs text-slate-500">
                  Enter your administrator credentials to continue
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1D63FF] focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1D63FF] focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D63FF] px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-[#1552db] disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                <span>Sign In to Workspace</span>
              </button>
            </form>
          </div>
        </div>

        <div className="text-center text-xs text-slate-400 lg:hidden">
          © {new Date().getFullYear()} DigitalCraft Studio. All rights reserved.
        </div>
      </main>
    </div>
  );
}
