import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const orderId = Number(id);
  const d = await request.json();
  const amount = Number(d.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ error: "Invalid payment amount" }, { status: 400 });
  }

  const db = getDb();
  const order = db
    .prepare("SELECT id, amount, currency, payment_method_code FROM orders WHERE id = ?")
    .get(orderId) as
    | { id: number; amount: number; currency: string; payment_method_code: string }
    | undefined;
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const status = d.status || "confirmed";
  db.prepare(
    `INSERT INTO payment_transactions (order_id, amount, currency, payment_method_code, reference, status, notes, recorded_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    orderId,
    amount,
    d.currency || order.currency,
    d.payment_method_code || order.payment_method_code,
    d.reference || "",
    status,
    d.notes || "",
    admin.email
  );

  // Recalculate paid_amount from confirmed transactions
  const sumRow = db
    .prepare(
      "SELECT COALESCE(SUM(amount), 0) as total FROM payment_transactions WHERE order_id = ? AND status = 'confirmed'"
    )
    .get(orderId) as { total: number };

  const newPaid = sumRow.total;
  const newPaymentStatus =
    newPaid >= order.amount && order.amount > 0
      ? "paid"
      : newPaid > 0
      ? "partially_paid"
      : "pending";

  db.prepare(
    `UPDATE orders SET paid_amount = ?, payment_status = ?, transaction_reference = CASE WHEN ? != '' THEN ? ELSE transaction_reference END, updated_at = datetime('now') WHERE id = ?`
  ).run(newPaid, newPaymentStatus, d.reference || "", d.reference || "", orderId);

  return NextResponse.json({
    ok: true,
    paid_amount: newPaid,
    payment_status: newPaymentStatus,
  });
}
