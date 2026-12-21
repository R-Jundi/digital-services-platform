import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getAllLabels } from "@/lib/data";
import { getDb } from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ labels: getAllLabels() });
}

export async function PUT(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const updates: Array<{
    key: string;
    value_en: string;
    value_ar: string;
    display_lines?: string;
    category?: string;
    description?: string;
  }> = Array.isArray(body.labels) ? body.labels : [body];

  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO labels (key, category, value_en, value_ar, description, display_lines, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET
      value_en = excluded.value_en,
      value_ar = excluded.value_ar,
      display_lines = COALESCE(NULLIF(excluded.display_lines, ''), labels.display_lines),
      category = COALESCE(NULLIF(excluded.category, ''), labels.category),
      description = COALESCE(NULLIF(excluded.description, ''), labels.description),
      updated_at = datetime('now')
  `);

  const tx = db.transaction(() => {
    for (const item of updates) {
      if (!item.key) continue;
      stmt.run(
        item.key.trim(),
        item.category || "common",
        item.value_en ?? "",
        item.value_ar ?? "",
        item.description || "",
        item.display_lines || "auto"
      );
    }
  });
  tx();

  return NextResponse.json({ ok: true, labels: getAllLabels() });
}
