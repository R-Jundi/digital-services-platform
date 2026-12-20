import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import {
  buildWhatsAppUrl,
  getPaymentMethods,
  getServiceById,
  getSiteSettings,
} from "@/lib/data";

const OrderSchema = z.object({
  service_id: z.number().int().positive().nullable().optional(),
  custom_service_title: z.string().max(160).optional(),
  category: z.enum(["website", "mobile_app", "domain"]).default("website"),
  domain_name: z.string().max(120).optional().default(""),
  customer_name: z.string().min(2).max(120),
  customer_email: z.string().email().max(160),
  customer_phone: z.string().min(6).max(40),
  customer_company: z.string().max(120).optional().default(""),
  project_notes: z.string().max(2000).optional().default(""),
  locale: z.enum(["en", "ar"]).default("en"),
  currency: z.enum(["USD", "JOD"]).default("USD"),
  payment_method_code: z.string().min(2).max(50),
  transaction_reference: z.string().max(120).optional().default(""),
});

function generateOrderNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${year}-${rand}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = OrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check all required fields.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const enabledMethods = getPaymentMethods(true);
    const paymentMethod = enabledMethods.find(
      (m) => m.code === data.payment_method_code
    );
    if (!paymentMethod) {
      return NextResponse.json(
        { error: "Selected payment method is not available." },
        { status: 400 }
      );
    }

    const service = data.service_id ? getServiceById(data.service_id) : null;
    const amount = service
      ? data.currency === "JOD"
        ? service.price_jod
        : service.price_usd
      : 0;
    const serviceTitle =
      service?.title_en || data.custom_service_title || "Custom Digital Project";
    const category = service?.category || data.category;

    const db = getDb();
    let orderNumber = generateOrderNumber();
    while (
      db
        .prepare("SELECT 1 FROM orders WHERE order_number = ?")
        .get(orderNumber)
    ) {
      orderNumber = generateOrderNumber();
    }

    const paymentStatus = data.transaction_reference.trim()
      ? "awaiting_verification"
      : "pending";

    const result = db
      .prepare(
        `INSERT INTO orders (
          order_number, service_id, service_title_snapshot, category, domain_name,
          customer_name, customer_email, customer_phone, customer_company, project_notes,
          locale, currency, amount, paid_amount, payment_method_code,
          payment_status, order_status, transaction_reference
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, 'new', ?)`
      )
      .run(
        orderNumber,
        service?.id ?? null,
        serviceTitle,
        category,
        data.domain_name.trim(),
        data.customer_name.trim(),
        data.customer_email.trim(),
        data.customer_phone.trim(),
        data.customer_company.trim(),
        data.project_notes.trim(),
        data.locale,
        data.currency,
        amount,
        paymentMethod.code,
        paymentStatus,
        data.transaction_reference.trim()
      );

    const settings = getSiteSettings();
    const waText =
      data.locale === "ar"
        ? `مرحباً، قمت بتقديم طلب جديد رقم ${orderNumber} للخدمة: ${service?.title_ar || serviceTitle} (${amount} ${data.currency}) عبر ${paymentMethod.name_ar}.${data.transaction_reference ? ` الرقم المرجعي: ${data.transaction_reference}` : ""}`
        : `Hello! I just submitted order ${orderNumber} for ${serviceTitle} (${amount} ${data.currency}) via ${paymentMethod.name_en}.${data.transaction_reference ? ` Ref: ${data.transaction_reference}` : ""}`;

    return NextResponse.json(
      {
        id: result.lastInsertRowid,
        order_number: orderNumber,
        amount,
        currency: data.currency,
        payment_status: paymentStatus,
        payment_method: paymentMethod,
        whatsapp_url: buildWhatsAppUrl(settings.whatsapp_number, waText),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit order. Please try again." },
      { status: 500 }
    );
  }
}
