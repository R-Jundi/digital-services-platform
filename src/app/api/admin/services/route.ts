import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentAdmin } from "@/lib/auth";
import { getServices } from "@/lib/data";
import { getDb } from "@/lib/db";

const ServiceSchema = z.object({
  slug: z.string().min(2).max(120),
  category: z.enum(["website", "mobile_app", "domain"]),
  title_en: z.string().min(2).max(180),
  title_ar: z.string().min(2).max(180),
  short_desc_en: z.string().default(""),
  short_desc_ar: z.string().default(""),
  full_desc_en: z.string().default(""),
  full_desc_ar: z.string().default(""),
  features_en: z.array(z.string()).default([]),
  features_ar: z.array(z.string()).default([]),
  price_usd: z.number().nonnegative(),
  price_jod: z.number().nonnegative(),
  billing_cycle: z.enum(["one_time", "yearly", "monthly"]).default("one_time"),
  delivery_days: z.number().int().positive().default(7),
  badge_en: z.string().default(""),
  badge_ar: z.string().default(""),
  is_featured: z.boolean().default(false),
  is_active: z.boolean().default(true),
  sort_order: z.number().int().default(0),
  seo_title_en: z.string().default(""),
  seo_title_ar: z.string().default(""),
  seo_desc_en: z.string().default(""),
  seo_desc_ar: z.string().default(""),
});

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ services: getServices() });
}

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = ServiceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid service data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const d = parsed.data;
    const db = getDb();
    const res = db
      .prepare(
        `INSERT INTO services (
          slug, category, title_en, title_ar, short_desc_en, short_desc_ar,
          full_desc_en, full_desc_ar, features_en, features_ar,
          price_usd, price_jod, billing_cycle, delivery_days,
          badge_en, badge_ar, is_featured, is_active, sort_order,
          seo_title_en, seo_title_ar, seo_desc_en, seo_desc_ar
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        d.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        d.category,
        d.title_en,
        d.title_ar,
        d.short_desc_en,
        d.short_desc_ar,
        d.full_desc_en,
        d.full_desc_ar,
        JSON.stringify(d.features_en),
        JSON.stringify(d.features_ar),
        d.price_usd,
        d.price_jod,
        d.billing_cycle,
        d.delivery_days,
        d.badge_en,
        d.badge_ar,
        d.is_featured ? 1 : 0,
        d.is_active ? 1 : 0,
        d.sort_order,
        d.seo_title_en,
        d.seo_title_ar,
        d.seo_desc_en,
        d.seo_desc_ar
      );

    return NextResponse.json({ id: res.lastInsertRowid, ok: true }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to create service";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
