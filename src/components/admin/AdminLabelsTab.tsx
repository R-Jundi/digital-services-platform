"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Loader2, Save, Search } from "lucide-react";
import type { LabelRecord } from "@/lib/types";

export function AdminLabelsTab() {
  const [labels, setLabels] = useState<LabelRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [dirty, setDirty] = useState<
    Record<string, { value_en: string; value_ar: string; display_lines: string }>
  >({});
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/labels");
    if (res.ok) {
      const data = await res.json();
      setLabels(data.labels || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const categories = ["all", ...Array.from(new Set(labels.map((l) => l.category)))];

  const filtered = labels.filter((l) => {
    if (category !== "all" && l.category !== category) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      l.key.toLowerCase().includes(q) ||
      l.value_en.toLowerCase().includes(q) ||
      l.value_ar.toLowerCase().includes(q) ||
      l.description.toLowerCase().includes(q)
    );
  });

  function updateField(
    key: string,
    field: "value_en" | "value_ar" | "display_lines",
    val: string
  ) {
    const orig = labels.find((l) => l.key === key);
    if (!orig) return;
    setDirty((prev) => ({
      ...prev,
      [key]: {
        value_en: prev[key]?.value_en ?? orig.value_en,
        value_ar: prev[key]?.value_ar ?? orig.value_ar,
        display_lines: prev[key]?.display_lines ?? orig.display_lines ?? "auto",
        [field]: val,
      },
    }));
  }

  async function saveChanges() {
    const keys = Object.keys(dirty);
    if (keys.length === 0) return;
    setSaving(true);
    const payload = keys.map((k) => ({
      key: k,
      value_en: dirty[k].value_en,
      value_ar: dirty[k].value_ar,
      display_lines: dirty[k].display_lines,
    }));
    const res = await fetch("/api/admin/labels", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ labels: payload }),
    });
    setSaving(false);
    if (res.ok) {
      const data = await res.json();
      setLabels(data.labels || []);
      setDirty({});
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
    }
  }

  const dirtyCount = Object.keys(dirty).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Bilingual Content & UI Labels (Live CMS)
          </h2>
          <p className="text-xs text-slate-500">
            Change any headline, brand name, button, or section label in English and Arabic — updates live immediately.
          </p>
        </div>

        <button
          type="button"
          onClick={saveChanges}
          disabled={dirtyCount === 0 || saving}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : savedToast ? (
            <Check className="h-4 w-4" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>
            {savedToast
              ? "Saved Live!"
              : dirtyCount > 0
              ? `Save ${dirtyCount} Change${dirtyCount > 1 ? "s" : ""}`
              : "All Saved"}
          </span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search keys, English, or Arabic text..."
            className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase ${
                category === cat
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading labels...
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((l) => {
            const valEn = dirty[l.key]?.value_en ?? l.value_en;
            const valAr = dirty[l.key]?.value_ar ?? l.value_ar;
            const dispLines = dirty[l.key]?.display_lines ?? l.display_lines ?? "auto";
            const isDirty = Boolean(dirty[l.key]);

            return (
              <div
                key={l.key}
                className={`rounded-2xl border bg-white p-4 ${
                  isDirty ? "border-indigo-400 ring-1 ring-indigo-100" : "border-slate-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-bold text-indigo-700">
                      {l.key}
                    </span>
                    <span className="ml-2 text-[11px] text-slate-500">
                      {l.description}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-[11px] font-bold text-slate-500">
                      Display:
                    </label>
                    <select
                      value={dispLines}
                      onChange={(e) =>
                        updateField(l.key, "display_lines", e.target.value)
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 outline-none focus:border-indigo-500"
                    >
                      <option value="auto">Auto (Full / Manual Breaks)</option>
                      <option value="1">1 Line</option>
                      <option value="2">2 Lines (Balanced)</option>
                      <option value="3">3 Lines</option>
                    </select>
                  </div>
                </div>
                <div className="mt-2.5 grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500">
                      English
                    </label>
                    <textarea
                      rows={2}
                      value={valEn}
                      onChange={(e) =>
                        updateField(l.key, "value_en", e.target.value)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500">
                      Arabic (العربية)
                    </label>
                    <textarea
                      rows={2}
                      dir="rtl"
                      value={valAr}
                      onChange={(e) =>
                        updateField(l.key, "value_ar", e.target.value)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
