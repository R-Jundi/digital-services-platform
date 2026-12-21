"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Loader2, Lock, Rocket, ShieldCheck } from "lucide-react";

const STARFIELD_BG =
  "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1800&q=80";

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
    <div
      className="relative flex min-h-screen flex-col justify-between bg-[#050914] bg-cover bg-center text-white"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(5, 11, 26, 0.72) 0%, rgba(5, 11, 26, 0.88) 70%, #050914 100%), url('${STARFIELD_BG}')`,
      }}
    >
      {/* Floating White Pill Navbar (Sprocket Rocket Style) */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
        <header className="flex items-center justify-between rounded-xl bg-white px-5 py-3 text-slate-900 shadow-2xl">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D63FF] text-white shadow-sm">
              <Rocket className="h-5 w-5" />
            </div>
            <span className="text-base font-black tracking-tight text-slate-950">
              DigitalCraft <span className="text-[#1D63FF]">Admin</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm font-semibold text-slate-700">
            <Link href="/en" className="hover:text-[#1D63FF] transition">
              EN Website
            </Link>
            <Link href="/ar" className="hover:text-[#1D63FF] transition">
              الموقع بالعربية
            </Link>
            <Link
              href="/en"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#1D63FF] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#1552db]"
            >
              View Live Site <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>
      </div>

      {/* Split Cosmic Hero + Floating White Sign-In Card */}
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-5xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Control.
            <br />
            Customize.
            <br />
            Launch.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
            Your bilingual command center is designed to help you manage
            websites, mobile apps, domains, pricing, AI Agent leads, and
            payments — fast, flexible, and live in seconds.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-[#60a5fa]" />
              Protected Admin Workspace
            </span>
            <Link
              href="/en"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
            >
              Open Public Storefront <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-white p-8 text-slate-900 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1D63FF] text-white">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-950">
                  Admin Sign In
                </h2>
                <p className="text-xs text-slate-500">
                  Sign in to manage content, themes, orders &amp; inquiries
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#1D63FF] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#1D63FF] focus:bg-white"
                />
              </div>

              {error && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D63FF] px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#1552db] disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                <span>Get Started — Sign In</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Subtle Footer */}
      <div className="mx-auto w-full max-w-6xl px-4 pb-6 text-center text-xs text-slate-400 sm:px-6">
        © {new Date().getFullYear()} DigitalCraft Studio. All rights reserved.
      </div>
    </div>
  );
}
