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
    `UPDATE contact_inquiries SET
      status = COALESCE(?, status),
      follow_up_date = COALESCE(?, follow_up_date),
      admin_notes = COALESCE(?, admin_notes),
      updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    d.status ?? null,
    d.follow_up_date ?? null,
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
  db.prepare("DELETE FROM contact_inquiries WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
