import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getPortfolioSamples } from "@/lib/data";
import { getDb } from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ portfolio: getPortfolioSamples(false) });
}

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const d = await request.json();
    const db = getDb();
    const slug = String(d.slug || d.title_en || "sample")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-");
    const res = db
      .prepare(
        `INSERT INTO portfolio_samples (
          slug, title_en, title_ar, category, client_industry_en, client_industry_ar,
          summary_en, summary_ar, highlights_en, highlights_ar, tech_stack,
          demo_url, preview_theme, image_url, is_featured, is_active, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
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
        d.is_active !== false ? 1 : 0,
        Number(d.sort_order || 0)
      );
    return NextResponse.json({ id: res.lastInsertRowid, ok: true }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Create failed";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
