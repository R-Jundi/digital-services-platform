import { getDb } from "./db";
import type {
  ContactInquiryRecord,
  Currency,
  LabelRecord,
  Locale,
  OrderRecord,
  PaymentMethodRecord,
  PaymentTransactionRecord,
  PortfolioPreviewTheme,
  PortfolioRecord,
  ServiceRecord,
  SiteSettings,
} from "./types";

function parseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getSiteSettings(): SiteSettings {
  const db = getDb();
  const rows = db
    .prepare("SELECT key, value FROM site_settings")
    .all() as Array<{ key: string; value: string }>;
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return {
    whatsapp_number: map.whatsapp_number || "00962777766212",
    whatsapp_default_message_en: map.whatsapp_default_message_en || "",
    whatsapp_default_message_ar: map.whatsapp_default_message_ar || "",
    ai_agent_name_en: map.ai_agent_name_en || "DigitalCraft AI Assistant",
    ai_agent_name_ar: map.ai_agent_name_ar || "المساعد الذكي — ديجيتال كرافت",
    ai_welcome_en:
      map.ai_welcome_en ||
      "Hi! I am your AI Assistant. Ask me anything about our websites, mobile apps, domains, pricing, SEO, or payment options — or leave your details for a tailored quote!",
    ai_welcome_ar:
      map.ai_welcome_ar ||
      "مرحباً! أنا المساعد الذكي. اسألني أي شيء عن تصميم المواقع أو تطبيقات الجوال أو حجز النطاقات أو الأسعار وطرق الدفع — أو اترك بياناتك ليتواصل معك فريقنا بعرض مخصص!",
    ai_custom_knowledge: map.ai_custom_knowledge || "",
    ai_openai_model: map.ai_openai_model || "gpt-4o-mini",
    theme_mode: (map.theme_mode as SiteSettings["theme_mode"]) || "obsidian",
    theme_preset: map.theme_preset || "indigo",
    theme_primary: map.theme_primary || "#4f46e5",
    theme_accent: map.theme_accent || "#10b981",
    theme_hero_from: map.theme_hero_from || "#020617",
    theme_hero_to: map.theme_hero_to || "#1e1b4b",
    layout_width: (map.layout_width as SiteSettings["layout_width"]) || "wide",
    layout_line_mode:
      (map.layout_line_mode as SiteSettings["layout_line_mode"]) || "single",
    layout_card_view:
      (map.layout_card_view as SiteSettings["layout_card_view"]) || "grid_3",
    pricing_discount_percent: map.pricing_discount_percent || "0",
    pricing_promo_en: map.pricing_promo_en || "",
    pricing_promo_ar: map.pricing_promo_ar || "",
    contact_email: map.contact_email || "info@digitalcraft.jo",
    contact_phone: map.contact_phone || "+962 77 776 6212",
    office_address_en: map.office_address_en || "Amman, Jordan",
    office_address_ar: map.office_address_ar || "عمّان، الأردن",
    default_currency: (map.default_currency === "JOD" ? "JOD" : "USD") as Currency,
    jod_rate: map.jod_rate || "0.71",
    seo_site_url:
      map.seo_site_url ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000",
    seo_title_en: map.seo_title_en || "DigitalCraft Studio",
    seo_title_ar: map.seo_title_ar || "ديجيتال كرافت ستوديو",
    seo_description_en: map.seo_description_en || "",
    seo_description_ar: map.seo_description_ar || "",
    seo_keywords_en: map.seo_keywords_en || "",
    seo_keywords_ar: map.seo_keywords_ar || "",
    og_image_url: map.og_image_url || "",
    google_analytics_id: map.google_analytics_id || "",
  };
}

export function getAllLabels(): LabelRecord[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM labels ORDER BY category ASC, key ASC")
    .all() as LabelRecord[];
}

export function getLabelMap(locale: Locale): Record<string, string> {
  const rows = getAllLabels();
  const dict: Record<string, string> = {};
  for (const r of rows) {
    dict[r.key] = locale === "ar" ? r.value_ar || r.value_en : r.value_en || r.value_ar;
  }
  return dict;
}

export function getLabelDisplayMap(): Record<string, string> {
  const rows = getAllLabels();
  const dict: Record<string, string> = {};
  for (const r of rows) {
    dict[r.key] = r.display_lines || "auto";
  }
  return dict;
}

export function labelLineClass(mode?: string): string {
  switch (mode) {
    case "1":
      return "whitespace-pre-line line-clamp-1 max-w-none";
    case "2":
      return "whitespace-pre-line line-clamp-2 [text-wrap:balance] max-w-3xl";
    case "3":
      return "whitespace-pre-line line-clamp-3";
    default:
      return "whitespace-pre-line";
  }
}

export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) return digits.slice(2);
  return digits;
}

export function buildWhatsAppUrl(number: string, message?: string): string {
  const clean = normalizeWhatsAppNumber(number);
  const base = `https://wa.me/${clean}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

function mapService(row: Record<string, unknown>): ServiceRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    category: row.category as ServiceRecord["category"],
    title_en: String(row.title_en),
    title_ar: String(row.title_ar),
    short_desc_en: String(row.short_desc_en),
    short_desc_ar: String(row.short_desc_ar),
    full_desc_en: String(row.full_desc_en),
    full_desc_ar: String(row.full_desc_ar),
    features_en: parseJson<string[]>(String(row.features_en), []),
    features_ar: parseJson<string[]>(String(row.features_ar), []),
    price_usd: Number(row.price_usd),
    price_jod: Number(row.price_jod),
    billing_cycle: row.billing_cycle as ServiceRecord["billing_cycle"],
    delivery_days: Number(row.delivery_days),
    badge_en: String(row.badge_en || ""),
    badge_ar: String(row.badge_ar || ""),
    is_featured: Boolean(row.is_featured),
    is_active: Boolean(row.is_active),
    sort_order: Number(row.sort_order),
    seo_title_en: String(row.seo_title_en || ""),
    seo_title_ar: String(row.seo_title_ar || ""),
    seo_desc_en: String(row.seo_desc_en || ""),
    seo_desc_ar: String(row.seo_desc_ar || ""),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export function getServices(options?: {
  activeOnly?: boolean;
  category?: string;
}): ServiceRecord[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: unknown[] = [];
  if (options?.activeOnly) clauses.push("is_active = 1");
  if (options?.category && options.category !== "all") {
    clauses.push("category = ?");
    params.push(options.category);
  }
  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM services ${where} ORDER BY sort_order ASC, id ASC`)
    .all(...params) as Array<Record<string, unknown>>;
  return rows.map(mapService);
}

export function getServiceBySlug(slug: string): ServiceRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM services WHERE slug = ?")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapService(row) : null;
}

export function getServiceById(id: number): ServiceRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM services WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapService(row) : null;
}

const DEFAULT_PREVIEW_THEME: PortfolioPreviewTheme = {
  primary: "#0f172a",
  secondary: "#1e293b",
  accent: "#3b82f6",
  heroTitleEn: "Modern Digital Experience",
  heroTitleAr: "تجربة رقمية عصرية",
  heroSubtitleEn: "Fast, bilingual, and engineered for search engines.",
  heroSubtitleAr: "سريع، ثنائي اللغة، ومصمم لتصدر محركات البحث.",
  stats: [],
  sections: [],
};

function mapPortfolio(row: Record<string, unknown>): PortfolioRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title_en: String(row.title_en),
    title_ar: String(row.title_ar),
    category: row.category as PortfolioRecord["category"],
    client_industry_en: String(row.client_industry_en || ""),
    client_industry_ar: String(row.client_industry_ar || ""),
    summary_en: String(row.summary_en || ""),
    summary_ar: String(row.summary_ar || ""),
    highlights_en: parseJson<string[]>(String(row.highlights_en), []),
    highlights_ar: parseJson<string[]>(String(row.highlights_ar), []),
    tech_stack: parseJson<string[]>(String(row.tech_stack), []),
    demo_url: String(row.demo_url || ""),
    preview_theme: parseJson<PortfolioPreviewTheme>(
      String(row.preview_theme),
      DEFAULT_PREVIEW_THEME
    ),
    image_url: String(row.image_url || ""),
    is_featured: Boolean(row.is_featured),
    is_active: Boolean(row.is_active),
    sort_order: Number(row.sort_order),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export function getPortfolioSamples(activeOnly = true): PortfolioRecord[] {
  const db = getDb();
  const where = activeOnly ? "WHERE is_active = 1" : "";
  const rows = db
    .prepare(
      `SELECT * FROM portfolio_samples ${where} ORDER BY sort_order ASC, id ASC`
    )
    .all() as Array<Record<string, unknown>>;
  return rows.map(mapPortfolio);
}

function mapPaymentMethod(row: Record<string, unknown>): PaymentMethodRecord {
  return {
    id: Number(row.id),
    code: String(row.code),
    name_en: String(row.name_en),
    name_ar: String(row.name_ar),
    description_en: String(row.description_en || ""),
    description_ar: String(row.description_ar || ""),
    instructions_en: String(row.instructions_en || ""),
    instructions_ar: String(row.instructions_ar || ""),
    account_details: parseJson<Record<string, string>>(
      String(row.account_details),
      {}
    ),
    is_enabled: Boolean(row.is_enabled),
    sort_order: Number(row.sort_order),
    updated_at: String(row.updated_at),
  };
}

export function getPaymentMethods(enabledOnly = true): PaymentMethodRecord[] {
  const db = getDb();
  const where = enabledOnly ? "WHERE is_enabled = 1" : "";
  const rows = db
    .prepare(
      `SELECT * FROM payment_methods ${where} ORDER BY sort_order ASC, id ASC`
    )
    .all() as Array<Record<string, unknown>>;
  return rows.map(mapPaymentMethod);
}

export function getOrders(): OrderRecord[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM orders ORDER BY id DESC")
    .all() as OrderRecord[];
}

export function getOrderTransactions(orderId: number): PaymentTransactionRecord[] {
  const db = getDb();
  return db
    .prepare(
      "SELECT * FROM payment_transactions WHERE order_id = ? ORDER BY id DESC"
    )
    .all(orderId) as PaymentTransactionRecord[];
}

export function getContactInquiries(): ContactInquiryRecord[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM contact_inquiries ORDER BY id DESC")
    .all() as ContactInquiryRecord[];
}

export function getDashboardStats() {
  const db = getDb();
  const orders = getOrders();
  const inquiries = getContactInquiries();
  const servicesCount = (
    db.prepare("SELECT COUNT(*) as c FROM services WHERE is_active = 1").get() as {
      c: number;
    }
  ).c;
  const portfolioCount = (
    db
      .prepare("SELECT COUNT(*) as c FROM portfolio_samples WHERE is_active = 1")
      .get() as { c: number }
  ).c;

  let totalRevenueUsd = 0;
  let pendingAmountUsd = 0;
  const jodToUsd = 1 / 0.71;

  for (const o of orders) {
    if (o.payment_status === "cancelled" || o.payment_status === "refunded") {
      continue;
    }
    const mult = o.currency === "JOD" ? jodToUsd : 1;
    totalRevenueUsd += (o.paid_amount || 0) * mult;
    const remaining = Math.max(0, (o.amount || 0) - (o.paid_amount || 0));
    pendingAmountUsd += remaining * mult;
  }

  return {
    totalOrders: orders.length,
    paidOrders: orders.filter((o) => o.payment_status === "paid").length,
    awaitingVerification: orders.filter(
      (o) => o.payment_status === "awaiting_verification"
    ).length,
    newInquiries: inquiries.filter((i) => i.status === "new").length,
    totalInquiries: inquiries.length,
    activeServices: servicesCount,
    activePortfolio: portfolioCount,
    totalRevenueUsd: Math.round(totalRevenueUsd * 100) / 100,
    pendingAmountUsd: Math.round(pendingAmountUsd * 100) / 100,
  };
}
