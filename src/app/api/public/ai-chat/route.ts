import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getPaymentMethods,
  getPortfolioSamples,
  getServices,
  getSiteSettings,
} from "@/lib/data";
import { getDb } from "@/lib/db";
import type { Locale, ServiceRecord } from "@/lib/types";

const ChatSchema = z.object({
  message: z.string().max(2000).optional().default(""),
  locale: z.enum(["en", "ar"]).default("en"),
  history: z
    .array(
      z.object({
        sender: z.enum(["agent", "user"]),
        text: z.string(),
      })
    )
    .max(30)
    .default([]),
  prospect: z
    .object({
      name: z.string().min(2).max(120),
      email: z.string().email().max(160),
      phone: z.string().max(40).optional().default(""),
      company: z.string().max(120).optional().default(""),
      service_interest: z.string().max(120).optional().default(""),
      notes: z.string().max(2000).optional().default(""),
    })
    .optional(),
});

function formatPrice(s: ServiceRecord, discountPct: number) {
  const mult = discountPct > 0 ? (100 - discountPct) / 100 : 1;
  const usd = Math.round(s.price_usd * mult);
  const jod = Math.round(s.price_jod * mult);
  return `$${usd} USD / ${jod} JOD`;
}

function generateSmartReply(
  rawMsg: string,
  locale: Locale,
  services: ServiceRecord[],
  discountPct: number
): { reply: string; shouldCollectProspect: boolean; suggestedLinks?: Array<{ label: string; href: string }> } {
  const isAr = locale === "ar";
  const q = rawMsg.toLowerCase();
  const paymentMethods = getPaymentMethods(true);
  const portfolio = getPortfolioSamples(true);
  const settings = getSiteSettings();

  const websites = services.filter((s) => s.category === "website");
  const apps = services.filter((s) => s.category === "mobile_app");
  const domains = services.filter((s) => s.category === "domain");

  const hasAny = (words: string[]) => words.some((w) => q.includes(w));

  // Greeting
  if (
    hasAny(["hello", "hi", "hey", "salam", "مرحبا", "اهلا", "أهلا", "السلام"]) &&
    rawMsg.trim().length < 28
  ) {
    return {
      reply: isAr
        ? "أهلاً وسهلاً بك! يمكنني مساعدتك فوراً بأسعار تصميم المواقع، تطبيقات الجوال، حجز النطاقات (.com / .jo)، طرق الدفع، ونماذج أعمالنا. بماذا ترغب أن نبدأ؟"
        : "Hello! I can help you right away with website packages, mobile apps, domain registration (.com / .jo), payment methods, and sample projects. What are you looking to build?",
      shouldCollectProspect: false,
    };
  }

  // Payments inquiry
  if (
    hasAny([
      "pay",
      "paypal",
      "visa",
      "card",
      "credit",
      "cliq",
      "bank",
      "efawateer",
      "دفع",
      "كليك",
      "فيزا",
      "بطاقة",
      "فواتيركم",
      "تحويل",
      "باي بال",
    ])
  ) {
    const list = paymentMethods
      .map((p) => `• ${isAr ? p.name_ar : p.name_en}`)
      .join("\n");
    return {
      reply: isAr
        ? `نقبل طرق الدفع التالية بكل مرونة:\n${list}\n\nيمكنك الدفع بالدولار (USD) أو الدينار الأردني (JOD) مباشرة من صفحة الطلب، مع تتبع كامل لحالة الدفع. هل ترغب أن يتواصل معك فريقنا لمساعدتك في إتمام الطلب؟`
        : `We accept the following flexible payment methods:\n${list}\n\nYou can pay in USD or JOD directly on our Order page with full payment tracking. Would you like to leave your contact details so our team can assist you?`,
      shouldCollectProspect: false,
      suggestedLinks: [
        { label: isAr ? "صفحة الطلب والدفع" : "Go to Order & Checkout", href: `/${locale}/order` },
      ],
    };
  }

  // Domain inquiry
  if (
    hasAny([
      "domain",
      ".com",
      ".jo",
      ".ai",
      ".io",
      "نطاق",
      "دومين",
      "حجز نطاق",
    ])
  ) {
    const list = domains
      .map(
        (d) =>
          `• ${isAr ? d.title_ar : d.title_en}: ${formatPrice(d, discountPct)} (${
            isAr ? "سنوياً" : "yearly"
          })`
      )
      .join("\n");
    return {
      reply: isAr
        ? `نقدم حجز وتسجيل النطاقات مع إعداد DNS وربط البريد الرسمي:\n${list}\n\nيمكنك التحقق من توفر اسم النطاق المطلوب فوراً في صفحة النطاقات، أو اترك اسم النطاق وبياناتك هنا وسنتابع تسجيله لك.`
        : `We register domains with free DNS setup and business email records:\n${list}\n\nYou can check instant availability on our Domains page, or leave your contact details here and we'll handle registration for you.`,
      shouldCollectProspect: false,
      suggestedLinks: [
        { label: isAr ? "فحص توفر النطاق" : "Check Domain Availability", href: `/${locale}/domains` },
      ],
    };
  }

  // Mobile apps inquiry
  if (
    hasAny([
      "mobile",
      "app",
      "ios",
      "android",
      "flutter",
      "react native",
      "تطبيق",
      "موبايل",
      "جوال",
      "ايفون",
      "اندرويد",
    ])
  ) {
    const list = apps
      .map(
        (a) =>
          `• ${isAr ? a.title_ar : a.title_en}: ${formatPrice(a, discountPct)} (${
            a.delivery_days
          } ${isAr ? "يوم" : "days"})`
      )
      .join("\n");
    return {
      reply: isAr
        ? `نطور تطبيقات جوال احترافية لنظامي iOS و Android ثنائية اللغة مع لوحة تحكم ويب:\n${list}\n\nإذا كانت لديك فكرة تطبيق مخصص، اترك بياناتك هنا وسيتواصل معك فريقنا بعرض فني وسعري مفصّل.`
        : `We build bilingual iOS & Android mobile applications with push notifications and an admin web panel:\n${list}\n\nIf you have custom app requirements, leave your contact info below and our team will follow up with a tailored proposal.`,
      shouldCollectProspect: true,
      suggestedLinks: [
        { label: isAr ? "استعراض باقات التطبيقات" : "View Mobile App Packages", href: `/${locale}/services` },
      ],
    };
  }

  // Website / E-commerce / SaaS inquiry
  if (
    hasAny([
      "website",
      "site",
      "web",
      "ecommerce",
      "e-commerce",
      "store",
      "shop",
      "saas",
      "seo",
      "موقع",
      "متجر",
      "تصميم",
      "محركات البحث",
    ])
  ) {
    const list = websites
      .map(
        (w) =>
          `• ${isAr ? w.title_ar : w.title_en}: ${formatPrice(w, discountPct)} (${
            w.delivery_days
          } ${isAr ? "يوم" : "days"})`
      )
      .join("\n");
    return {
      reply: isAr
        ? `جميع مواقعنا مصممة بأعلى معايير SEO ثنائية اللغة (عربي RTL وإنجليزي LTR):\n${list}${
            discountPct > 0 ? `\n\n🎉 عرض حالي: خصم ${discountPct}% مطبّق على الباقات!` : ""
          }\n\nهل ترغب في معاينة نماذج أعمالنا أو ترك بياناتك للحصول على عرض مخصص لمشروعك؟`
        : `All our websites are bilingual (EN/AR RTL) and engineered for #1 Google SEO:\n${list}${
            discountPct > 0 ? `\n\nActive Promo: ${discountPct}% discount currently applied!` : ""
          }\n\nWould you like to preview our sample websites or leave your contact details for a custom quote?`,
      shouldCollectProspect: false,
      suggestedLinks: [
        { label: isAr ? "شاهد نماذج المواقع" : "Preview Sample Websites", href: `/${locale}/portfolio` },
        { label: isAr ? "اطلب الآن" : "Order Package", href: `/${locale}/order` },
      ],
    };
  }

  // Pricing inquiry
  if (
    hasAny([
      "price",
      "cost",
      "pricing",
      "how much",
      "budget",
      "quote",
      "package",
      "سعر",
      "اسعار",
      "أسعار",
      "كم",
      "تكلفة",
      "باقة",
      "باقات",
      "عرض سعر",
    ])
  ) {
    const list = services
      .slice(0, 6)
      .map((s) => `• ${isAr ? s.title_ar : s.title_en}: ${formatPrice(s, discountPct)}`)
      .join("\n");
    return {
      reply: isAr
        ? `إليك ملخص باقاتنا الحالية (بالدولار والدينار الأردني):\n${list}${
            discountPct > 0 ? `\n\nخصم ترويجي حالي: ${discountPct}%` : ""
          }\n\nللحصول على عرض سعر دقيق حسب متطلبات مشروعك، اترك بياناتك أدناه وسيتواصل معك فريقنا قريباً.`
        : `Here is a summary of our current packages (USD & JOD):\n${list}${
            discountPct > 0 ? `\n\nCurrent Promo Discount: ${discountPct}% off` : ""
          }\n\nFor an exact quote tailored to your project scope, share your details below so our team can follow up.`,
      shouldCollectProspect: true,
      suggestedLinks: [
        { label: isAr ? "كل الخدمات والأسعار" : "View All Services & Pricing", href: `/${locale}/services` },
      ],
    };
  }

  // Portfolio / Samples inquiry
  if (
    hasAny([
      "sample",
      "portfolio",
      "example",
      "demo",
      "work",
      "نموذج",
      "نماذج",
      "اعمال",
      "أعمال",
      "معرض",
    ])
  ) {
    const list = portfolio
      .slice(0, 4)
      .map((p) => `• ${isAr ? p.title_ar : p.title_en} (${isAr ? p.client_industry_ar : p.client_industry_en})`)
      .join("\n");
    return {
      reply: isAr
        ? `لدينا نماذج تفاعلية جاهزة للمعاينة في عدة قطاعات:\n${list}\n\nيمكنك فتح المعاينة التفاعلية (حاسوب وجوال) من صفحة نماذج الأعمال.`
        : `We have interactive live previews across multiple industries:\n${list}\n\nYou can test Desktop & Mobile previews on our Sample Websites page.`,
      shouldCollectProspect: false,
      suggestedLinks: [
        { label: isAr ? "فتح معرض النماذج" : "Open Sample Websites", href: `/${locale}/portfolio` },
      ],
    };
  }

  // Custom knowledge / Fallback -> answer + invite prospect contact capture
  const extraHint = settings.ai_custom_knowledge
    ? `\n\n${settings.ai_custom_knowledge.slice(0, 260)}`
    : "";

  return {
    reply: isAr
      ? `شكراً لاستفسارك! يمكنني مساعدتك بتفاصيل تصميم المواقع، تطبيقات الجوال، حجز النطاقات، والأسعار. للحصول على إجابة مخصصة ومتابعة مباشرة من فريقنا حول طلبك، يُرجى ترك اسمك وبريدك أو رقم هاتفك أدناه وسنتواصل معك في أقرب وقت.${extraHint}`
      : `Thanks for your question! While I can instantly answer general questions about our websites, mobile apps, domains, pricing, and payment options, our specialists would love to give you a tailored answer on this. Please leave your contact details below and we will follow up with you shortly.${extraHint}`,
    shouldCollectProspect: true,
    suggestedLinks: [
      { label: isAr ? "تصفح الخدمات" : "Browse Services", href: `/${locale}/services` },
      { label: isAr ? "صفحة التواصل" : "Contact Page", href: `/${locale}/contact` },
    ],
  };
}

async function tryOpenAiReply(
  message: string,
  history: Array<{ sender: "agent" | "user"; text: string }>,
  locale: Locale,
  services: ServiceRecord[],
  discountPct: number
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const settings = getSiteSettings();
  const paymentMethods = getPaymentMethods(true);
  const portfolio = getPortfolioSamples(true);

  const systemPrompt = [
    `You are ${locale === "ar" ? settings.ai_agent_name_ar : settings.ai_agent_name_en}, a helpful bilingual sales and support AI agent for a digital agency offering High-SEO Websites, Mobile Apps (iOS & Android), and Domain Registration.`,
    `Reply concisely in ${locale === "ar" ? "Arabic" : "English"}.`,
    `Active Services & Pricing (${discountPct > 0 ? `${discountPct}% promo discount active` : "standard pricing"}):`,
    ...services.map(
      (s) =>
        `- ${s.title_en} / ${s.title_ar} (${s.category}): ${formatPrice(s, discountPct)}, ${s.delivery_days} days delivery.`
    ),
    `Accepted Payment Methods: ${paymentMethods.map((p) => p.name_en).join(", ")}.`,
    `Sample Projects: ${portfolio.map((p) => p.title_en).join(", ")}.`,
    `Contact Email: ${settings.contact_email}, Phone: ${settings.contact_phone}.`,
    settings.ai_custom_knowledge
      ? `Additional Business Knowledge:\n${settings.ai_custom_knowledge}`
      : "",
    `Always answer whatever is possible accurately from this info. If the visitor needs a custom quote, complex project consultation, or human follow-up, politely invite them to leave their name, email, and phone in the form below so the team can follow up.`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: settings.ai_openai_model || "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 350,
        messages: [
          { role: "system", content: systemPrompt },
          ...history.slice(-8).map((h) => ({
            role: h.sender === "user" ? "user" : "assistant",
            content: h.text,
          })),
          { role: "user", content: message },
        ],
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = ChatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid chat request" }, { status: 400 });
    }

    const { message, locale, history, prospect } = parsed.data;
    const settings = getSiteSettings();
    const services = getServices({ activeOnly: true });
    const discountPct = Math.min(
      80,
      Math.max(0, Number(settings.pricing_discount_percent) || 0)
    );

    // Save prospect lead + full chat transcript to contact_inquiries for Admin follow-up
    if (prospect) {
      const db = getDb();
      const transcriptText = history
        .map((m) => `${m.sender === "user" ? "Visitor" : "AI Agent"}: ${m.text}`)
        .join("\n");
      const summaryMessage =
        prospect.notes.trim() ||
        history
          .filter((h) => h.sender === "user")
          .map((h) => h.text)
          .slice(-3)
          .join(" | ") ||
        "Requested follow-up via AI Assistant";

      const res = db
        .prepare(
          `INSERT INTO contact_inquiries (
            name, email, phone, company, source, service_interest,
            budget_range, message, transcript, locale, status
          ) VALUES (?, ?, ?, ?, 'ai_agent', ?, '', ?, ?, ?, 'new')`
        )
        .run(
          prospect.name.trim(),
          prospect.email.trim(),
          prospect.phone.trim(),
          prospect.company.trim(),
          prospect.service_interest.trim() || "AI Assistant Lead",
          summaryMessage,
          transcriptText,
          locale
        );

      return NextResponse.json({
        saved: true,
        inquiry_id: res.lastInsertRowid,
        reply:
          locale === "ar"
            ? `شكراً ${prospect.name}! تم حفظ بياناتك ومحادثتك بنجاح لدى فريقنا، وسنتواصل معك قريباً للرد والمتابعة.`
            : `Thank you, ${prospect.name}! Your contact details and chat summary have been saved. Our team will follow up with you shortly.`,
      });
    }

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const llmReply = await tryOpenAiReply(
      message,
      history,
      locale,
      services,
      discountPct
    );
    if (llmReply) {
      return NextResponse.json({
        reply: llmReply,
        shouldCollectProspect: history.filter((h) => h.sender === "user").length >= 1,
        suggestedLinks: [],
      });
    }

    const smart = generateSmartReply(message, locale, services, discountPct);
    return NextResponse.json(smart);
  } catch {
    return NextResponse.json(
      { error: "AI Assistant is temporarily unavailable" },
      { status: 500 }
    );
  }
}
