"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { Locale } from "@/lib/types";

interface ContactFormProps {
  locale: Locale;
  labels: Record<string, string>;
}

export function ContactForm({ locale, labels }: ContactFormProps) {
  const isAr = locale === "ar";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceInterest, setServiceInterest] = useState("Website Development");
  const [budgetRange, setBudgetRange] = useState("$500 - $1,500");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service_interest: serviceInterest,
          budget_range: budgetRange,
          message,
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Error");
      } else {
        setSent(true);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError(isAr ? "تعذر الإرسال، حاول مرة أخرى" : "Failed to send message");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-3 text-xl font-extrabold text-slate-900">
          {isAr ? "شكراً لتواصلك معنا!" : "Thank You for Reaching Out!"}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          {isAr
            ? "تم استلام رسالتك وسيرد عليك فريقنا في أقرب وقت."
            : "Your message has been received and our team will respond shortly."}
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white"
        >
          {isAr ? "إرسال رسالة جديدة" : "Send Another Message"}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-slate-600">
            {isAr ? "الاسم الكامل *" : "Full Name *"}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600">
            {isAr ? "البريد الإلكتروني *" : "Email Address *"}
          </label>
          <input
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-bold text-slate-600">
            {isAr ? "رقم الهاتف / واتساب" : "Phone / WhatsApp"}
          </label>
          <input
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+962 7X XXX XXXX"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600">
            {isAr ? "الخدمة المطلوبة" : "Service Interest"}
          </label>
          <select
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
          >
            <option value="Website Development">
              {isAr ? "تصميم موقع إلكتروني" : "Website Development"}
            </option>
            <option value="E-Commerce Store">
              {isAr ? "متجر إلكتروني" : "E-Commerce Store"}
            </option>
            <option value="Mobile App (iOS & Android)">
              {isAr ? "تطبيق جوال (iOS & Android)" : "Mobile App (iOS & Android)"}
            </option>
            <option value="Domain Registration">
              {isAr ? "شراء وحجز نطاق" : "Domain Registration"}
            </option>
            <option value="Custom Project">
              {isAr ? "مشروع مخصص" : "Custom Solution"}
            </option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600">
            {isAr ? "الميزانية التقديرية" : "Estimated Budget"}
          </label>
          <select
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
          >
            <option value="Under $500">{isAr ? "أقل من $500" : "Under $500"}</option>
            <option value="$500 - $1,500">$500 - $1,500</option>
            <option value="$1,500 - $3,000">$1,500 - $3,000</option>
            <option value="$3,000+">$3,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-600">
          {isAr ? "تفاصيل رسالتك *" : "Your Message *"}
        </label>
        <textarea
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        <span>{labels["contact.send_btn"] || "Send Message"}</span>
      </button>
    </form>
  );
}
