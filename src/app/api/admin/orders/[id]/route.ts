import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const d = await request.json();
  const db = getDb();

  db.prepare(
    `UPDATE orders SET
      payment_status = COALESCE(?, payment_status),
      order_status = COALESCE(?, order_status),
      paid_amount = COALESCE(?, paid_amount),
      amount = COALESCE(?, amount),
      transaction_reference = COALESCE(?, transaction_reference),
      admin_notes = COALESCE(?, admin_notes),
      updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    d.payment_status ?? null,
    d.order_status ?? null,
    d.paid_amount !== undefined ? Number(d.paid_amount) : null,
    d.amount !== undefined ? Number(d.amount) : null,
    d.transaction_reference ?? null,
    d.admin_notes ?? null,
    Number(id)
  );

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const db = getDb();
  db.prepare("DELETE FROM orders WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
