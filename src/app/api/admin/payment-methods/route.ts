import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getPaymentMethods } from "@/lib/data";
import { getDb } from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ paymentMethods: getPaymentMethods(false) });
}

export async function PUT(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const d = await request.json();
  const db = getDb();
  db.prepare(
    `UPDATE payment_methods SET
      name_en = ?, name_ar = ?, description_en = ?, description_ar = ?,
      instructions_en = ?, instructions_ar = ?, account_details = ?,
      is_enabled = ?, sort_order = ?, updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    d.name_en,
    d.name_ar,
    d.description_en || "",
    d.description_ar || "",
    d.instructions_en || "",
    d.instructions_ar || "",
    JSON.stringify(d.account_details || {}),
    d.is_enabled ? 1 : 0,
    Number(d.sort_order || 0),
    Number(d.id)
  );
  return NextResponse.json({ ok: true, paymentMethods: getPaymentMethods(false) });
}
