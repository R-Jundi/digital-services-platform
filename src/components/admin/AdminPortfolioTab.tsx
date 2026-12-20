"use client";

import { useCallback, useEffect, useState } from "react";
import { Edit3, Loader2, Plus, Trash2, X } from "lucide-react";
import type { PortfolioRecord } from "@/lib/types";

const EMPTY_SAMPLE = {
  id: 0,
  slug: "",
  title_en: "",
  title_ar: "",
  category: "website" as PortfolioRecord["category"],
  client_industry_en: "",
  client_industry_ar: "",
  summary_en: "",
  summary_ar: "",
  highlights_en_text: "",
  highlights_ar_text: "",
  tech_stack_text: "Next.js, TypeScript, Tailwind CSS",
  demo_url: "",
  primary: "#0f172a",
  secondary: "#1e293b",
  accent: "#3b82f6",
  heroTitleEn: "",
  heroTitleAr: "",
  is_featured: true,
  is_active: true,
  sort_order: 10,
};

export function AdminPortfolioTab({ onMutated }: { onMutated: () => void }) {
  const [items, setItems] = useState<PortfolioRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_SAMPLE);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/portfolio");
    if (res.ok) {
      const data = await res.json();
      setItems(data.portfolio || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function openNew() {
    setForm(EMPTY_SAMPLE);
    setModalOpen(true);
  }

  function openEdit(p: PortfolioRecord) {
    setForm({
      id: p.id,
      slug: p.slug,
      title_en: p.title_en,
      title_ar: p.title_ar,
      category: p.category,
      client_industry_en: p.client_industry_en,
      client_industry_ar: p.client_industry_ar,
      summary_en: p.summary_en,
      summary_ar: p.summary_ar,
      highlights_en_text: p.highlights_en.join(", "),
      highlights_ar_text: p.highlights_ar.join("، "),
      tech_stack_text: p.tech_stack.join(", "),
      demo_url: p.demo_url,
      primary: p.preview_theme?.primary || "#0f172a",
      secondary: p.preview_theme?.secondary || "#1e293b",
      accent: p.preview_theme?.accent || "#3b82f6",
      heroTitleEn: p.preview_theme?.heroTitleEn || p.title_en,
      heroTitleAr: p.preview_theme?.heroTitleAr || p.title_ar,
      is_featured: p.is_featured,
      is_active: p.is_active,
      sort_order: p.sort_order,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      slug: form.slug || form.title_en,
      title_en: form.title_en,
      title_ar: form.title_ar,
      category: form.category,
      client_industry_en: form.client_industry_en,
      client_industry_ar: form.client_industry_ar,
      summary_en: form.summary_en,
      summary_ar: form.summary_ar,
      highlights_en: form.highlights_en_text
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
      highlights_ar: form.highlights_ar_text
        .split(/[,،]/)
        .map((x) => x.trim())
        .filter(Boolean),
      tech_stack: form.tech_stack_text
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
      demo_url: form.demo_url,
      preview_theme: {
        primary: form.primary,
        secondary: form.secondary,
        accent: form.accent,
        heroTitleEn: form.heroTitleEn || form.title_en,
        heroTitleAr: form.heroTitleAr || form.title_ar,
        heroSubtitleEn: form.summary_en,
        heroSubtitleAr: form.summary_ar,
        stats: [
          { labelEn: "SEO Score", labelAr: "تقييم SEO", value: "99/100" },
          { labelEn: "Load Time", labelAr: "سرعة التحميل", value: "0.8s" },
          { labelEn: "Languages", labelAr: "اللغات", value: "EN/AR" },
        ],
        sections: ["Bilingual Hero", "Service Showcase", "Lead Capture", "WhatsApp Integration"],
      },
      is_featured: form.is_featured,
      is_active: form.is_active,
      sort_order: Number(form.sort_order),
    };

    const url = form.id
      ? `/api/admin/portfolio/${form.id}`
      : "/api/admin/portfolio";
    await fetch(url, {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    setModalOpen(false);
    await load();
    onMutated();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this portfolio sample?")) return;
    await fetch(`/api/admin/portfolio/${id}`, { method: "DELETE" });
    await load();
    onMutated();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Sample Websites & Marketing Showcase
          </h2>
          <p className="text-xs text-slate-500">
            Add or customize sample websites and apps displayed to prospective clients.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add Sample Website
        </button>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading samples...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold uppercase text-slate-700">
                    {p.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      p.is_active
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {p.is_active ? "Visible" : "Hidden"}
                  </span>
                </div>
                <h3 className="mt-2 font-extrabold text-slate-900">{p.title_en}</h3>
                <div dir="rtl" className="text-xs text-slate-500">
                  {p.title_ar}
                </div>
                <p className="mt-2 text-xs text-slate-600">{p.summary_en}</p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">
                {form.id ? "Edit Sample Website" : "Add Sample Website"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Slug *
                </label>
                <input
                  type="text"
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as PortfolioRecord["category"],
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="website">Website</option>
                  <option value="ecommerce">E-Commerce</option>
                  <option value="mobile_app">Mobile App</option>
                  <option value="saas">SaaS</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={form.title_en}
                  onChange={(e) => setForm({ ...form, title_en: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Title (Arabic) *
                </label>
                <input
                  type="text"
                  required
                  dir="rtl"
                  value={form.title_ar}
                  onChange={(e) => setForm({ ...form, title_ar: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Industry (EN)
                </label>
                <input
                  type="text"
                  value={form.client_industry_en}
                  onChange={(e) =>
                    setForm({ ...form, client_industry_en: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Industry (AR)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={form.client_industry_ar}
                  onChange={(e) =>
                    setForm({ ...form, client_industry_ar: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Summary (EN)
                </label>
                <textarea
                  rows={2}
                  value={form.summary_en}
                  onChange={(e) => setForm({ ...form, summary_en: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Summary (AR)
                </label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={form.summary_ar}
                  onChange={(e) => setForm({ ...form, summary_ar: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Highlights EN (comma separated)
                </label>
                <input
                  type="text"
                  value={form.highlights_en_text}
                  onChange={(e) =>
                    setForm({ ...form, highlights_en_text: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Highlights AR (comma separated)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={form.highlights_ar_text}
                  onChange={(e) =>
                    setForm({ ...form, highlights_ar_text: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Live Demo URL (optional)
                </label>
                <input
                  type="url"
                  value={form.demo_url}
                  onChange={(e) => setForm({ ...form, demo_url: e.target.value })}
                  placeholder="https://example.com"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600">
                    Primary
                  </label>
                  <input
                    type="color"
                    value={form.primary}
                    onChange={(e) => setForm({ ...form, primary: e.target.value })}
                    className="mt-1 h-9 w-full rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600">
                    Secondary
                  </label>
                  <input
                    type="color"
                    value={form.secondary}
                    onChange={(e) => setForm({ ...form, secondary: e.target.value })}
                    className="mt-1 h-9 w-full rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600">
                    Accent
                  </label>
                  <input
                    type="color"
                    value={form.accent}
                    onChange={(e) => setForm({ ...form, accent: e.target.value })}
                    className="mt-1 h-9 w-full rounded-lg border border-slate-300"
                  />
                </div>
              </div>
              <div className="flex items-center gap-6 sm:col-span-2">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) =>
                      setForm({ ...form, is_active: e.target.checked })
                    }
                  />
                  Visible on public site
                </label>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                {saving ? "Saving..." : "Save Sample"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
