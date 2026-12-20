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
  const numId = Number(id);
  if (!Number.isFinite(numId)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const d = await request.json();
    const db = getDb();
    db.prepare(
      `UPDATE services SET
        slug = ?, category = ?, title_en = ?, title_ar = ?,
        short_desc_en = ?, short_desc_ar = ?, full_desc_en = ?, full_desc_ar = ?,
        features_en = ?, features_ar = ?, price_usd = ?, price_jod = ?,
        billing_cycle = ?, delivery_days = ?, badge_en = ?, badge_ar = ?,
        is_featured = ?, is_active = ?, sort_order = ?,
        seo_title_en = ?, seo_title_ar = ?, seo_desc_en = ?, seo_desc_ar = ?,
        updated_at = datetime('now')
       WHERE id = ?`
    ).run(
      String(d.slug || "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      d.category,
      d.title_en,
      d.title_ar,
      d.short_desc_en || "",
      d.short_desc_ar || "",
      d.full_desc_en || "",
      d.full_desc_ar || "",
      JSON.stringify(Array.isArray(d.features_en) ? d.features_en : []),
      JSON.stringify(Array.isArray(d.features_ar) ? d.features_ar : []),
      Number(d.price_usd || 0),
      Number(d.price_jod || 0),
      d.billing_cycle || "one_time",
      Number(d.delivery_days || 7),
      d.badge_en || "",
      d.badge_ar || "",
      d.is_featured ? 1 : 0,
      d.is_active ? 1 : 0,
      Number(d.sort_order || 0),
      d.seo_title_en || "",
      d.seo_title_ar || "",
      d.seo_desc_en || "",
      d.seo_desc_ar || "",
      numId
    );
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Update failed";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const db = getDb();
  db.prepare("DELETE FROM services WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
