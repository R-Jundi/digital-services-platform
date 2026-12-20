"use client";

import { useCallback, useEffect, useState } from "react";
import { Edit3, Loader2, Plus, Trash2, X } from "lucide-react";
import type { ServiceRecord } from "@/lib/types";

const EMPTY_FORM = {
  id: 0,
  slug: "",
  category: "website" as ServiceRecord["category"],
  title_en: "",
  title_ar: "",
  short_desc_en: "",
  short_desc_ar: "",
  full_desc_en: "",
  full_desc_ar: "",
  features_en_text: "",
  features_ar_text: "",
  price_usd: 490,
  price_jod: 350,
  billing_cycle: "one_time" as ServiceRecord["billing_cycle"],
  delivery_days: 7,
  badge_en: "",
  badge_ar: "",
  is_featured: false,
  is_active: true,
  sort_order: 10,
  seo_title_en: "",
  seo_title_ar: "",
  seo_desc_en: "",
  seo_desc_ar: "",
};

export function AdminServicesTab({ onMutated }: { onMutated: () => void }) {
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/services");
    if (res.ok) {
      const data = await res.json();
      setServices(data.services || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function openNew() {
    setForm(EMPTY_FORM);
    setError("");
    setModalOpen(true);
  }

  function openEdit(s: ServiceRecord) {
    setForm({
      id: s.id,
      slug: s.slug,
      category: s.category,
      title_en: s.title_en,
      title_ar: s.title_ar,
      short_desc_en: s.short_desc_en,
      short_desc_ar: s.short_desc_ar,
      full_desc_en: s.full_desc_en,
      full_desc_ar: s.full_desc_ar,
      features_en_text: s.features_en.join("\n"),
      features_ar_text: s.features_ar.join("\n"),
      price_usd: s.price_usd,
      price_jod: s.price_jod,
      billing_cycle: s.billing_cycle,
      delivery_days: s.delivery_days,
      badge_en: s.badge_en,
      badge_ar: s.badge_ar,
      is_featured: s.is_featured,
      is_active: s.is_active,
      sort_order: s.sort_order,
      seo_title_en: s.seo_title_en,
      seo_title_ar: s.seo_title_ar,
      seo_desc_en: s.seo_desc_en,
      seo_desc_ar: s.seo_desc_ar,
    });
    setError("");
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload = {
      ...form,
      features_en: form.features_en_text
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
      features_ar: form.features_ar_text
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
      price_usd: Number(form.price_usd),
      price_jod: Number(form.price_jod),
      delivery_days: Number(form.delivery_days),
      sort_order: Number(form.sort_order),
    };

    const url = form.id
      ? `/api/admin/services/${form.id}`
      : "/api/admin/services";
    const res = await fetch(url, {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) {
      setError(data.error || "Failed to save service");
      return;
    }
    setModalOpen(false);
    await load();
    onMutated();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this service package?")) return;
    await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    await load();
    onMutated();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Services & Pricing Catalog
          </h2>
          <p className="text-xs text-slate-500">
            Offer and administer Website, Mobile App, and Domain packages in English & Arabic.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add New Service
        </button>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading services...
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Service (EN / AR)</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Pricing</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-900">{s.title_en}</div>
                    <div dir="rtl" className="text-xs text-slate-500">
                      {s.title_ar}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold uppercase text-slate-700">
                      {s.category.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-800">
                    ${s.price_usd} / {s.price_jod} JOD
                    <span className="block text-[11px] font-normal text-slate-500">
                      {s.billing_cycle} • {s.delivery_days}d
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        s.is_active
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {s.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(s)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s.id)}
                        className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
                {form.id ? "Edit Service" : "Add New Service"}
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
                  Slug (URL ID) *
                </label>
                <input
                  type="text"
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="e.g. corporate-website-pro"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as ServiceRecord["category"],
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="website">Website</option>
                  <option value="mobile_app">Mobile App</option>
                  <option value="domain">Domain</option>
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
                  Short Description (English)
                </label>
                <textarea
                  rows={2}
                  value={form.short_desc_en}
                  onChange={(e) =>
                    setForm({ ...form, short_desc_en: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Short Description (Arabic)
                </label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={form.short_desc_ar}
                  onChange={(e) =>
                    setForm({ ...form, short_desc_ar: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Features EN (one per line)
                </label>
                <textarea
                  rows={4}
                  value={form.features_en_text}
                  onChange={(e) =>
                    setForm({ ...form, features_en_text: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Features AR (one per line)
                </label>
                <textarea
                  rows={4}
                  dir="rtl"
                  value={form.features_ar_text}
                  onChange={(e) =>
                    setForm({ ...form, features_ar_text: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600">
                    Price USD
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={form.price_usd}
                    onChange={(e) =>
                      setForm({ ...form, price_usd: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600">
                    Price JOD
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={form.price_jod}
                    onChange={(e) =>
                      setForm({ ...form, price_jod: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600">
                    Billing Cycle
                  </label>
                  <select
                    value={form.billing_cycle}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        billing_cycle: e.target
                          .value as ServiceRecord["billing_cycle"],
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="one_time">One-time</option>
                    <option value="yearly">Yearly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600">
                    Delivery Days
                  </label>
                  <input
                    type="number"
                    value={form.delivery_days}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        delivery_days: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Badge (English)
                </label>
                <input
                  type="text"
                  value={form.badge_en}
                  onChange={(e) => setForm({ ...form, badge_en: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Badge (Arabic)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={form.badge_ar}
                  onChange={(e) => setForm({ ...form, badge_ar: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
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
                  Active (visible on site)
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) =>
                      setForm({ ...form, is_featured: e.target.checked })
                    }
                  />
                  Featured highlight
                </label>
              </div>
            </div>

            {error && (
              <div className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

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
                {saving ? "Saving..." : "Save Service"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
