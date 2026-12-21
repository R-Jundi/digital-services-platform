"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RotateCcw,
  Save,
  Search,
} from "lucide-react";
import type { LabelRecord } from "@/lib/types";

interface SectionGroup {
  id: string;
  label: string;
  categories: string[];
}

const SECTION_GROUPS: SectionGroup[] = [
  { id: "home_all", label: "Homepage", categories: ["hero", "homepage"] },
  { id: "nav", label: "Header & Brand", categories: ["nav"] },
  { id: "portfolio", label: "Sample Websites", categories: ["portfolio"] },
  { id: "domains", label: "Domains", categories: ["domains"] },
  { id: "services", label: "Services", categories: ["services"] },
  { id: "checkout", label: "Order & Payments", categories: ["checkout"] },
  { id: "contact", label: "Contact", categories: ["contact"] },
  { id: "footer_legal", label: "Footer & Legal", categories: ["footer", "legal", "common"] },
  { id: "all", label: "All Labels", categories: [] },
];

const DISPLAY_OPTIONS = [
  { value: "auto", label: "Auto" },
  { value: "1", label: "1 Line" },
  { value: "2", label: "2 Lines" },
  { value: "3", label: "3 Lines" },
];

export function AdminLabelsTab() {
  const [labels, setLabels] = useState<LabelRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [section, setSection] = useState("home_all");
  const [selectedKey, setSelectedKey] = useState<string>("");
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

  const filtered = useMemo(() => {
    const group = SECTION_GROUPS.find((g) => g.id === section);
    return labels.filter((l) => {
      if (group && group.categories.length > 0) {
        if (!group.categories.includes(l.category)) return false;
      }
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        l.key.toLowerCase().includes(q) ||
        l.value_en.toLowerCase().includes(q) ||
        l.value_ar.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q)
      );
    });
  }, [labels, section, search]);

  useEffect(() => {
    if (filtered.length === 0) {
      setSelectedKey("");
      return;
    }
    if (!filtered.some((l) => l.key === selectedKey)) {
      setSelectedKey(filtered[0].key);
    }
  }, [filtered, selectedKey]);

  const selectedIndex = filtered.findIndex((l) => l.key === selectedKey);
  const activeLabel = selectedIndex >= 0 ? filtered[selectedIndex] : null;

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

  function revertKey(key: string) {
    setDirty((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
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

  function countForGroup(group: SectionGroup) {
    if (group.categories.length === 0) return labels.length;
    return labels.filter((l) => group.categories.includes(l.category)).length;
  }

  return (
    <div className="space-y-4">
      {/* Compact Section Tabs + Global Save Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {SECTION_GROUPS.map((g) => {
            const active = section === g.id;
            const count = countForGroup(g);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSection(g.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-[#1D63FF] text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>{g.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={saveChanges}
          disabled={dirtyCount === 0 || saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1D63FF] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#1552db] disabled:opacity-45"
        >
          {saving ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : savedToast ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Save className="h-3.5 w-3.5" />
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

      {loading ? (
        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-10 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading labels...
        </div>
      ) : (
        /* Split Master-Detail Workspace — No Endless Page Scrolling */
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Compact List Pane */}
          <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs lg:col-span-5">
            <div className="border-b border-slate-100 p-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by key, English, or Arabic..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-3 text-xs text-slate-900 outline-none focus:border-[#1D63FF] focus:bg-white"
                />
              </div>
            </div>

            <div className="flex-1 divide-y divide-slate-100 overflow-y-auto">
              {filtered.map((l) => {
                const isSelected = l.key === selectedKey;
                const isDirty = Boolean(dirty[l.key]);
                const previewEn = dirty[l.key]?.value_en ?? l.value_en;

                return (
                  <button
                    key={l.key}
                    type="button"
                    onClick={() => setSelectedKey(l.key)}
                    className={`block w-full px-4 py-3 text-left transition ${
                      isSelected
                        ? "bg-blue-50/80 border-l-4 border-[#1D63FF]"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-slate-900">
                        {l.description || l.key}
                      </span>
                      <div className="flex shrink-0 items-center gap-1.5">
                        {isDirty && (
                          <span className="h-2 w-2 rounded-full bg-[#1D63FF]" />
                        )}
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500">
                          {l.key}
                        </span>
                      </div>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-slate-500">
                      {previewEn}
                    </p>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="p-8 text-center text-xs text-slate-400">
                  No labels match your search.
                </div>
              )}
            </div>
          </div>

          {/* Right Focused Editor Pane */}
          <div className="flex h-[560px] flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-7">
            {activeLabel ? (
              (() => {
                const valEn = dirty[activeLabel.key]?.value_en ?? activeLabel.value_en;
                const valAr = dirty[activeLabel.key]?.value_ar ?? activeLabel.value_ar;
                const dispLines =
                  dirty[activeLabel.key]?.display_lines ??
                  activeLabel.display_lines ??
                  "auto";
                const isDirty = Boolean(dirty[activeLabel.key]);

                return (
                  <>
                    <div className="space-y-5 overflow-y-auto pr-1">
                      {/* Editor Header */}
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-mono text-xs font-bold text-[#1D63FF]">
                              {activeLabel.key}
                            </span>
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500">
                              {activeLabel.category}
                            </span>
                            {isDirty && (
                              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                                Unsaved
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 text-sm font-extrabold text-slate-950">
                            {activeLabel.description}
                          </h3>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={selectedIndex <= 0}
                            onClick={() =>
                              setSelectedKey(filtered[selectedIndex - 1].key)
                            }
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-35"
                            title="Previous label"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <span className="px-1.5 text-[11px] font-semibold text-slate-500">
                            {selectedIndex + 1} / {filtered.length}
                          </span>
                          <button
                            type="button"
                            disabled={selectedIndex >= filtered.length - 1}
                            onClick={() =>
                              setSelectedKey(filtered[selectedIndex + 1].key)
                            }
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-35"
                            title="Next label"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Display Lines Pill Selector */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          Display Line Mode
                        </label>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {DISPLAY_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() =>
                                updateField(
                                  activeLabel.key,
                                  "display_lines",
                                  opt.value
                                )
                              }
                              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                                dispLines === opt.value
                                  ? "bg-slate-950 text-white shadow-xs"
                                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* English Textarea */}
                      <div>
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-slate-700">
                            English Text
                          </label>
                          <span className="text-[11px] text-slate-400">
                            Press Enter for manual line break
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          value={valEn}
                          onChange={(e) =>
                            updateField(activeLabel.key, "value_en", e.target.value)
                          }
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1D63FF] focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        />
                      </div>

                      {/* Arabic Textarea */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          Arabic Text (العربية)
                        </label>
                        <textarea
                          rows={3}
                          dir="rtl"
                          value={valAr}
                          onChange={(e) =>
                            updateField(activeLabel.key, "value_ar", e.target.value)
                          }
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1D63FF] focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        />
                      </div>
                    </div>

                    {/* Footer Action Bar */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                      {isDirty ? (
                        <button
                          type="button"
                          onClick={() => revertKey(activeLabel.key)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-50"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Revert Item
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">
                          Select any item on the left to edit
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={saveChanges}
                        disabled={dirtyCount === 0 || saving}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#1D63FF] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#1552db] disabled:opacity-45"
                      >
                        {saving ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Save className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {dirtyCount > 0
                            ? `Save ${dirtyCount} Change${dirtyCount > 1 ? "s" : ""}`
                            : "All Saved"}
                        </span>
                      </button>
                    </div>
                  </>
                );
              })()
            ) : (
              <div className="my-auto text-center text-xs text-slate-400">
                Select a label from the list to edit.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
