"use client";

import { useState } from "react";
import {
  Bot,
  Calendar,
  ChevronDown,
  ChevronUp,
  Mail,
  MessageSquare,
  Phone,
  Save,
  Trash2,
} from "lucide-react";
import type { ContactInquiryRecord, InquiryStatus } from "@/lib/types";

const STATUSES: InquiryStatus[] = [
  "new",
  "contacted",
  "follow_up_scheduled",
  "quoted",
  "converted",
  "replied",
  "archived",
];

export function AdminInquiriesTab({
  inquiries,
  onRefresh,
}: {
  inquiries: ContactInquiryRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [sourceFilter, setSourceFilter] = useState<"all" | "ai_agent" | "contact_form">("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [edits, setEdits] = useState<
    Record<number, { status: InquiryStatus; follow_up_date: string; admin_notes: string }>
  >({});
  const [savingId, setSavingId] = useState<number | null>(null);

  const filtered = inquiries.filter((i) => {
    if (sourceFilter !== "all" && (i.source || "contact_form") !== sourceFilter)
      return false;
    if (statusFilter !== "all" && i.status !== statusFilter) return false;
    return true;
  });

  function getEdit(inq: ContactInquiryRecord) {
    return (
      edits[inq.id] || {
        status: inq.status,
        follow_up_date: inq.follow_up_date || "",
        admin_notes: inq.admin_notes || "",
      }
    );
  }

  async function saveFollowUp(inq: ContactInquiryRecord) {
    setSavingId(inq.id);
    const patch = getEdit(inq);
    await fetch(`/api/admin/inquiries/${inq.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    setSavingId(null);
    await onRefresh();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this inquiry/prospect?")) return;
    await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    await onRefresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Inquiries, AI Prospects & Follow-Up CRM
          </h2>
          <p className="text-xs text-slate-500">
            Review prospect details captured by the AI Agent and Contact Form, schedule follow-ups, and track status.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "ai_agent", "contact_form"] as const).map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => setSourceFilter(src)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                sourceFilter === src
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              {src === "all"
                ? "All Sources"
                : src === "ai_agent"
                ? "AI Agent Prospects"
                : "Contact Form"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {["all", ...STATUSES].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold capitalize ${
              statusFilter === st
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600"
            }`}
          >
            {st.replace(/_/g, " ")}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No inquiries or AI prospects match this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inq) => {
            const draft = getEdit(inq);
            const isAi = inq.source === "ai_agent";
            const expanded = expandedId === inq.id;

            return (
              <div
                key={inq.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          isAi
                            ? "bg-indigo-100 text-indigo-800"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {isAi ? (
                          <Bot className="h-3 w-3" />
                        ) : (
                          <MessageSquare className="h-3 w-3" />
                        )}
                        {isAi ? "AI Agent Prospect" : "Contact Form"}
                      </span>
                      <span className="font-extrabold text-slate-900">
                        {inq.name}
                      </span>
                      {inq.company && (
                        <span className="text-xs text-slate-500">
                          — {inq.company}
                        </span>
                      )}
                      <span className="text-xs text-slate-400">
                        {inq.created_at}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                      <a
                        href={`mailto:${inq.email}`}
                        className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" /> {inq.email}
                      </a>
                      {inq.phone && (
                        <a
                          href={`tel:${inq.phone}`}
                          className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:underline"
                        >
                          <Phone className="h-3.5 w-3.5" /> {inq.phone}
                        </a>
                      )}
                      {inq.service_interest && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                          {inq.service_interest}
                        </span>
                      )}
                      {inq.budget_range && (
                        <span className="text-slate-500">{inq.budget_range}</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(inq.id)}
                    className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                  {inq.message}
                </p>

                {inq.transcript && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(expanded ? null : inq.id)
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:underline"
                    >
                      {expanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                      {expanded
                        ? "Hide AI Conversation Transcript"
                        : "View Full AI Conversation Transcript"}
                    </button>
                    {expanded && (
                      <pre className="mt-2 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-xl border border-indigo-100 bg-indigo-50/40 p-3 text-xs text-slate-700">
                        {inq.transcript}
                      </pre>
                    )}
                  </div>
                )}

                {/* Follow-Up CRM Controls */}
                <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-12">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-500">
                      Follow-Up Status
                    </label>
                    <select
                      value={draft.status}
                      onChange={(e) =>
                        setEdits({
                          ...edits,
                          [inq.id]: {
                            ...draft,
                            status: e.target.value as InquiryStatus,
                          },
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold capitalize"
                    >
                      {STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st.replace(/_/g, " ")}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-500">
                      <Calendar className="mr-1 inline h-3 w-3" />
                      Next Follow-Up Date
                    </label>
                    <input
                      type="date"
                      value={draft.follow_up_date}
                      onChange={(e) =>
                        setEdits({
                          ...edits,
                          [inq.id]: {
                            ...draft,
                            follow_up_date: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-bold text-slate-500">
                      Follow-Up Notes
                    </label>
                    <input
                      type="text"
                      value={draft.admin_notes}
                      onChange={(e) =>
                        setEdits({
                          ...edits,
                          [inq.id]: { ...draft, admin_notes: e.target.value },
                        })
                      }
                      placeholder="e.g. Sent quote via email, call Tuesday..."
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="flex items-end sm:col-span-2">
                    <button
                      type="button"
                      disabled={savingId === inq.id}
                      onClick={() => saveFollowUp(inq)}
                      className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" />
                      {savingId === inq.id ? "Saving..." : "Save"}
                    </button>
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
