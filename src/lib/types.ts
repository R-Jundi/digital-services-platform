export type Locale = "en" | "ar";
export type Currency = "USD" | "JOD";

export type ThemeMode = "consult" | "obsidian" | "midnight" | "charcoal" | "light";
export type LayoutWidth = "standard" | "wide" | "full";
export type LayoutLineMode = "single" | "wrap";
export type LayoutCardView = "grid_3" | "grid_4" | "grid_2" | "list";

export interface SiteSettings {
  whatsapp_number: string;
  whatsapp_default_message_en: string;
  whatsapp_default_message_ar: string;
  ai_agent_name_en: string;
  ai_agent_name_ar: string;
  ai_welcome_en: string;
  ai_welcome_ar: string;
  ai_custom_knowledge: string;
  ai_openai_model: string;
  theme_mode: ThemeMode;
  theme_preset: string;
  theme_primary: string;
  theme_accent: string;
  theme_hero_from: string;
  theme_hero_to: string;
  layout_width: LayoutWidth;
  layout_line_mode: LayoutLineMode;
  layout_card_view: LayoutCardView;
  pricing_discount_percent: string;
  pricing_promo_en: string;
  pricing_promo_ar: string;
  contact_email: string;
  contact_phone: string;
  office_address_en: string;
  office_address_ar: string;
  default_currency: Currency;
  jod_rate: string;
  seo_site_url: string;
  seo_title_en: string;
  seo_title_ar: string;
  seo_description_en: string;
  seo_description_ar: string;
  seo_keywords_en: string;
  seo_keywords_ar: string;
  og_image_url: string;
  google_analytics_id: string;
}

export type LabelDisplayLines = "auto" | "1" | "2" | "3";

export interface LabelRecord {
  key: string;
  category: string;
  value_en: string;
  value_ar: string;
  description: string;
  display_lines?: LabelDisplayLines;
  updated_at: string;
}

export interface ServiceRecord {
  id: number;
  slug: string;
  category: "website" | "mobile_app" | "domain";
  title_en: string;
  title_ar: string;
  short_desc_en: string;
  short_desc_ar: string;
  full_desc_en: string;
  full_desc_ar: string;
  features_en: string[];
  features_ar: string[];
  price_usd: number;
  price_jod: number;
  billing_cycle: "one_time" | "yearly" | "monthly";
  delivery_days: number;
  badge_en: string;
  badge_ar: string;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  seo_title_en: string;
  seo_title_ar: string;
  seo_desc_en: string;
  seo_desc_ar: string;
  created_at: string;
  updated_at: string;
}

export interface PortfolioPreviewTheme {
  primary: string;
  secondary: string;
  accent: string;
  heroTitleEn: string;
  heroTitleAr: string;
  heroSubtitleEn: string;
  heroSubtitleAr: string;
  stats: Array<{ labelEn: string; labelAr: string; value: string }>;
  sections: string[];
}

export interface PortfolioRecord {
  id: number;
  slug: string;
  title_en: string;
  title_ar: string;
  category: "website" | "ecommerce" | "mobile_app" | "saas";
  client_industry_en: string;
  client_industry_ar: string;
  summary_en: string;
  summary_ar: string;
  highlights_en: string[];
  highlights_ar: string[];
  tech_stack: string[];
  demo_url: string;
  preview_theme: PortfolioPreviewTheme;
  image_url: string;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface PaymentMethodRecord {
  id: number;
  code: string;
  name_en: string;
  name_ar: string;
  description_en: string;
  description_ar: string;
  instructions_en: string;
  instructions_ar: string;
  account_details: Record<string, string>;
  is_enabled: boolean;
  sort_order: number;
  updated_at: string;
}

export type PaymentStatus =
  | "pending"
  | "awaiting_verification"
  | "partially_paid"
  | "paid"
  | "refunded"
  | "cancelled";

export type OrderStatus =
  | "new"
  | "in_progress"
  | "review"
  | "completed"
  | "cancelled";

export interface OrderRecord {
  id: number;
  order_number: string;
  service_id: number | null;
  service_title_snapshot: string;
  category: string;
  domain_name: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_company: string;
  project_notes: string;
  locale: Locale;
  currency: Currency;
  amount: number;
  paid_amount: number;
  payment_method_code: string;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  transaction_reference: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentTransactionRecord {
  id: number;
  order_id: number;
  amount: number;
  currency: Currency;
  payment_method_code: string;
  reference: string;
  status: "pending" | "confirmed" | "failed" | "refunded";
  notes: string;
  recorded_by: string;
  created_at: string;
}

export type InquiryStatus =
  | "new"
  | "contacted"
  | "follow_up_scheduled"
  | "quoted"
  | "converted"
  | "replied"
  | "archived";

export interface ContactInquiryRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  source: "contact_form" | "ai_agent";
  service_interest: string;
  budget_range: string;
  message: string;
  transcript: string;
  locale: Locale;
  status: InquiryStatus;
  follow_up_date: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}
