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
    `UPDATE portfolio_samples SET
      slug = ?, title_en = ?, title_ar = ?, category = ?,
      client_industry_en = ?, client_industry_ar = ?,
      summary_en = ?, summary_ar = ?,
      highlights_en = ?, highlights_ar = ?, tech_stack = ?,
      demo_url = ?, preview_theme = ?, image_url = ?,
      is_featured = ?, is_active = ?, sort_order = ?,
      updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    String(d.slug || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
    d.title_en,
    d.title_ar,
    d.category || "website",
    d.client_industry_en || "",
    d.client_industry_ar || "",
    d.summary_en || "",
    d.summary_ar || "",
    JSON.stringify(Array.isArray(d.highlights_en) ? d.highlights_en : []),
    JSON.stringify(Array.isArray(d.highlights_ar) ? d.highlights_ar : []),
    JSON.stringify(Array.isArray(d.tech_stack) ? d.tech_stack : []),
    d.demo_url || "",
    JSON.stringify(d.preview_theme || {}),
    d.image_url || "",
    d.is_featured ? 1 : 0,
    d.is_active ? 1 : 0,
    Number(d.sort_order || 0),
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
  db.prepare("DELETE FROM portfolio_samples WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
