import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";

const ContactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().max(40).optional().default(""),
  service_interest: z.string().max(120).optional().default(""),
  budget_range: z.string().max(80).optional().default(""),
  message: z.string().min(5).max(3000),
  locale: z.enum(["en", "ar"]).default("en"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const db = getDb();
    const res = db
      .prepare(
        `INSERT INTO contact_inquiries (name, email, phone, service_interest, budget_range, message, locale, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'new')`
      )
      .run(
        d.name.trim(),
        d.email.trim(),
        d.phone.trim(),
        d.service_interest.trim(),
        d.budget_range.trim(),
        d.message.trim(),
        d.locale
      );

    return NextResponse.json({ id: res.lastInsertRowid, ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not submit your message." },
      { status: 500 }
    );
  }
}
