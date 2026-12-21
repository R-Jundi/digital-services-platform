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
  const findStmt = db.prepare("SELECT key FROM labels WHERE key = ?");
  const updateStmt = db.prepare(`
    UPDATE labels SET
      value_en = ?,
      value_ar = ?,
      display_lines = COALESCE(NULLIF(?, ''), display_lines),
      category = COALESCE(NULLIF(?, ''), category),
      description = COALESCE(NULLIF(?, ''), description),
      updated_at = datetime('now')
    WHERE key = ?
  `);
  const insertStmt = db.prepare(`
    INSERT INTO labels (key, category, value_en, value_ar, description, display_lines, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
  `);

  const tx = db.transaction(() => {
    for (const item of updates) {
      if (!item.key) continue;
      const key = item.key.trim();
      const exists = findStmt.get(key);
      if (exists) {
        updateStmt.run(
          item.value_en ?? "",
          item.value_ar ?? "",
          item.display_lines || "",
          item.category || "",
          item.description || "",
          key
        );
      } else {
        insertStmt.run(
          key,
          item.category || "common",
          item.value_en ?? "",
          item.value_ar ?? "",
          item.description || "",
          item.display_lines || "auto"
        );
      }
    }
  });
  tx();

  return NextResponse.json({ ok: true, labels: getAllLabels() });
}
