import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getSiteSettings } from "@/lib/data";
import { getDb } from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ settings: getSiteSettings() });
}

export async function PUT(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as Record<string, string>;
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO site_settings (key, value, updated_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')
  `);

  const tx = db.transaction(() => {
    for (const [k, v] of Object.entries(body)) {
      if (typeof v === "string") {
        stmt.run(k, v);
      }
    }
  });
  tx();

  return NextResponse.json({ ok: true, settings: getSiteSettings() });
}
