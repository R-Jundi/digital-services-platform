"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, DollarSign, Loader2, Plus, Trash2, X } from "lucide-react";
import type {
  OrderRecord,
  OrderStatus,
  PaymentStatus,
  PaymentTransactionRecord,
} from "@/lib/types";

interface OrderWithTx extends OrderRecord {
  transactions: PaymentTransactionRecord[];
}

const PAYMENT_STATUSES: PaymentStatus[] = [
  "pending",
  "awaiting_verification",
  "partially_paid",
  "paid",
  "refunded",
  "cancelled",
];

const ORDER_STATUSES: OrderStatus[] = [
  "new",
  "in_progress",
  "review",
  "completed",
  "cancelled",
];

export function AdminOrdersTab({ onMutated }: { onMutated: () => void }) {
  const [orders, setOrders] = useState<OrderWithTx[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [payModalOrder, setPayModalOrder] = useState<OrderWithTx | null>(null);
  const [payAmount, setPayAmount] = useState("");
  const [payMethod, setPayMethod] = useState("");
  const [payRef, setPayRef] = useState("");
  const [payNotes, setPayNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/orders");
    if (res.ok) {
      const data = await res.json();
      setOrders(data.orders || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function updateOrder(id: number, patch: Partial<OrderRecord>) {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    await load();
    onMutated();
  }

  async function deleteOrder(id: number) {
    if (!confirm("Delete this order?")) return;
    await fetch(`/api/admin/orders/${id}`, { method: "DELETE" });
    await load();
    onMutated();
  }

  async function recordPayment(e: React.FormEvent) {
    e.preventDefault();
    if (!payModalOrder) return;
    setSaving(true);
    await fetch(`/api/admin/orders/${payModalOrder.id}/transactions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: Number(payAmount),
        currency: payModalOrder.currency,
        payment_method_code: payMethod || payModalOrder.payment_method_code,
        reference: payRef,
        notes: payNotes,
        status: "confirmed",
      }),
    });
    setSaving(false);
    setPayModalOrder(null);
    setPayAmount("");
    setPayRef("");
    setPayNotes("");
    await load();
    onMutated();
  }

  const filtered = orders.filter(
    (o) => statusFilter === "all" || o.payment_status === statusFilter
  );

  function badgeColor(status: PaymentStatus) {
    if (status === "paid") return "bg-emerald-100 text-emerald-800";
    if (status === "partially_paid") return "bg-blue-100 text-blue-800";
    if (status === "awaiting_verification") return "bg-amber-100 text-amber-800";
    if (status === "refunded" || status === "cancelled")
      return "bg-rose-100 text-rose-800";
    return "bg-slate-100 text-slate-700";
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Orders & Payment Tracking
          </h2>
          <p className="text-xs text-slate-500">
            Verify PayPal, Visa, CliQ, Bank Transfer & eFAWATEERcom payments and log transactions.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["all", ...PAYMENT_STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize ${
                statusFilter === st
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {st.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-12 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading orders...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No orders matching this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((o) => {
            const remaining = Math.max(0, o.amount - o.paid_amount);
            return (
              <div
                key={o.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-black text-indigo-700">
                        {o.order_number}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${badgeColor(
                          o.payment_status
                        )}`}
                      >
                        {o.payment_status.replace(/_/g, " ")}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold uppercase text-slate-700">
                        {o.payment_method_code.replace(/_/g, " ")}
                      </span>
                      <span className="text-xs text-slate-400">
                        {o.created_at}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-extrabold text-slate-900">
                      {o.service_title_snapshot}
                      {o.domain_name && (
                        <span className="ml-2 rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-700">
                          {o.domain_name}
                        </span>
                      )}
                    </h3>
                    <div className="mt-1 text-xs text-slate-600">
                      <strong>{o.customer_name}</strong> ({o.customer_email} •{" "}
                      {o.customer_phone})
                      {o.customer_company ? ` — ${o.customer_company}` : ""}
                    </div>
                    {o.transaction_reference && (
                      <div className="mt-1 text-xs text-slate-600">
                        Client Ref:{" "}
                        <span className="font-mono font-bold text-slate-900">
                          {o.transaction_reference}
                        </span>
                      </div>
                    )}
                    {o.project_notes && (
                      <p className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700">
                        {o.project_notes}
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-black text-slate-900">
                      {o.amount} {o.currency}
                    </div>
                    <div className="text-xs font-semibold text-emerald-700">
                      Paid: {o.paid_amount} {o.currency}
                    </div>
                    {remaining > 0 && (
                      <div className="text-xs font-semibold text-amber-700">
                        Balance: {remaining} {o.currency}
                      </div>
                    )}
                  </div>
                </div>

                {/* Controls */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="text-xs font-bold text-slate-500">
                      Payment:
                      <select
                        value={o.payment_status}
                        onChange={(e) =>
                          updateOrder(o.id, {
                            payment_status: e.target.value as PaymentStatus,
                          })
                        }
                        className="ml-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                      >
                        {PAYMENT_STATUSES.map((ps) => (
                          <option key={ps} value={ps}>
                            {ps.replace(/_/g, " ")}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="text-xs font-bold text-slate-500">
                      Order:
                      <select
                        value={o.order_status}
                        onChange={(e) =>
                          updateOrder(o.id, {
                            order_status: e.target.value as OrderStatus,
                          })
                        }
                        className="ml-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                      >
                        {ORDER_STATUSES.map((os) => (
                          <option key={os} value={os}>
                            {os.replace(/_/g, " ")}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPayModalOrder(o);
                        setPayAmount(String(remaining > 0 ? remaining : o.amount));
                        setPayMethod(o.payment_method_code);
                        setPayRef(o.transaction_reference || "");
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Record Payment
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteOrder(o.id)}
                      className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                      title="Delete Order"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Transactions log */}
                {o.transactions && o.transactions.length > 0 && (
                  <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Recorded Payment Transactions
                    </div>
                    <div className="mt-1.5 space-y-1">
                      {o.transactions.map((tx) => (
                        <div
                          key={tx.id}
                          className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700"
                        >
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="font-bold">
                              {tx.amount} {tx.currency}
                            </span>
                            <span className="uppercase text-slate-500">
                              via {tx.payment_method_code}
                            </span>
                            {tx.reference && (
                              <span className="font-mono text-slate-600">
                                ({tx.reference})
                              </span>
                            )}
                            {tx.notes && (
                              <span className="text-slate-500">— {tx.notes}</span>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-400">
                            {tx.created_at}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Record Payment Modal */}
      {payModalOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setPayModalOrder(null)}
        >
          <form
            onSubmit={recordPayment}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                <DollarSign className="h-5 w-5 text-emerald-600" />
                Record Payment — {payModalOrder.order_number}
              </h3>
              <button
                type="button"
                onClick={() => setPayModalOrder(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Amount Received ({payModalOrder.currency}) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Payment Method
                </label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="paypal">PayPal</option>
                  <option value="visa_card">Visa / Credit Card</option>
                  <option value="cliq">CliQ</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="efawateercom">eFAWATEERcom</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Transaction Reference / Receipt #
                </label>
                <input
                  type="text"
                  value={payRef}
                  onChange={(e) => setPayRef(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Notes
                </label>
                <input
                  type="text"
                  value={payNotes}
                  onChange={(e) => setPayNotes(e.target.value)}
                  placeholder="e.g. Verified in bank statement"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPayModalOrder(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                {saving ? "Saving..." : "Confirm Payment"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
