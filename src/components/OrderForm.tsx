"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  Bot,
  Building2,
  CheckCircle2,
  CreditCard,
  Landmark,
  Loader2,
  Receipt,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import { openAiAgentChat } from "@/components/AiAgentWidget";
import type {
  Currency,
  Locale,
  PaymentMethodRecord,
  ServiceRecord,
} from "@/lib/types";

interface OrderFormProps {
  locale: Locale;
  labels: Record<string, string>;
  services: ServiceRecord[];
  paymentMethods: PaymentMethodRecord[];
}

export function OrderForm({
  locale,
  labels,
  services,
  paymentMethods,
}: OrderFormProps) {
  const isAr = locale === "ar";
  const searchParams = useSearchParams();

  const initialServiceSlug = searchParams.get("service") || "";
  const initialDomain = searchParams.get("domain") || "";
  const initialSample = searchParams.get("sample") || "";
  const initialCurrency =
    searchParams.get("currency") === "JOD" ? "JOD" : "USD";

  const matchedService = services.find((s) => s.slug === initialServiceSlug);

  const [selectedServiceId, setSelectedServiceId] = useState<number>(
    matchedService?.id || services[0]?.id || 0
  );
  const [currency, setCurrency] = useState<Currency>(initialCurrency);
  const [domainName, setDomainName] = useState(initialDomain);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCompany, setCustomerCompany] = useState("");
  const [projectNotes, setProjectNotes] = useState(
    initialSample
      ? isAr
        ? `أرغب بتصميم مشابه للنموذج: ${initialSample}`
        : `Interested in a design similar to sample: ${initialSample}`
      : ""
  );
  const [paymentCode, setPaymentCode] = useState(
    paymentMethods[0]?.code || "paypal"
  );
  const [txRef, setTxRef] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<{
    order_number: string;
    amount: number;
    currency: string;
    payment_status: string;
    payment_method: PaymentMethodRecord;
  } | null>(null);

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) || null,
    [services, selectedServiceId]
  );

  const activePaymentMethod = useMemo(
    () => paymentMethods.find((p) => p.code === paymentCode) || paymentMethods[0],
    [paymentMethods, paymentCode]
  );

  const price = selectedService
    ? currency === "JOD"
      ? selectedService.price_jod
      : selectedService.price_usd
    : 0;

  function paymentIcon(code: string) {
    if (code === "paypal") return Wallet;
    if (code === "visa_card") return CreditCard;
    if (code === "cliq") return Smartphone;
    if (code === "bank_transfer") return Landmark;
    if (code === "efawateercom") return Receipt;
    return CreditCard;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/public/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: selectedService?.id || null,
          category: selectedService?.category || "website",
          domain_name: domainName,
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          customer_company: customerCompany,
          project_notes: projectNotes,
          locale,
          currency,
          payment_method_code: paymentCode,
          transaction_reference: txRef,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || (isAr ? "تعذر إرسال الطلب" : "Submission failed"));
      } else {
        setConfirmation(data);
      }
    } catch {
      setError(isAr ? "حدث خطأ في الاتصال" : "Network error");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
          {isAr ? "تم استلام طلبك بنجاح!" : "Your Order Has Been Received!"}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {isAr
            ? "احتفظ برقم الطلب المرجعي أدناه. سيتواصل معك فريقنا فوراً لتأكيد الدفع والبدء بالتنفيذ."
            : "Keep your order reference below. Our team will reach out shortly to confirm payment and kick off your project."}
        </p>

        <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <div>
            <div className="text-xs font-semibold text-slate-500">
              {isAr ? "رقم الطلب" : "Order Number"}
            </div>
            <div dir="ltr" className="mt-0.5 font-mono text-base font-extrabold text-indigo-700">
              {confirmation.order_number}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">
              {isAr ? "المبلغ المطلوب" : "Order Amount"}
            </div>
            <div className="mt-0.5 text-base font-extrabold text-slate-900">
              {confirmation.currency === "JOD"
                ? `${confirmation.amount} JOD`
                : `$${confirmation.amount} USD`}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">
              {isAr ? "طريقة الدفع" : "Payment Method"}
            </div>
            <div className="mt-0.5 font-bold text-slate-800">
              {isAr
                ? confirmation.payment_method.name_ar
                : confirmation.payment_method.name_en}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">
              {isAr ? "حالة الدفع" : "Payment Status"}
            </div>
            <div className="mt-0.5 font-bold text-amber-700">
              {confirmation.payment_status === "awaiting_verification"
                ? isAr
                  ? "بانتظار التحقق من الإيصال"
                  : "Awaiting Verification"
                : isAr
                ? "بانتظار إتمام الدفع"
                : "Pending Payment"}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              openAiAgentChat(
                isAr
                  ? `لدي استفسار حول طلبي رقم ${confirmation.order_number}`
                  : `I have a question about my order ${confirmation.order_number}`
              )
            }
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
          >
            <Bot className="h-5 w-5" />
            <span>
              {isAr
                ? "استفسر عن طلبك عبر المساعد الذكي"
                : "Ask AI Assistant About Your Order"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            {isAr ? "طلب خدمة أخرى" : "Place Another Order"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        {/* Step 1: Service & Domain */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-extrabold text-slate-900">
            {isAr ? "1. اختر الخدمة والعملة" : "1. Select Package & Currency"}
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-600">
                {isAr ? "الباقة / الخدمة" : "Service Package"}
              </label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {isAr ? s.title_ar : s.title_en} —{" "}
                    {currency === "JOD" ? `${s.price_jod} JOD` : `$${s.price_usd}`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600">
                {isAr ? "العملة" : "Currency"}
              </label>
              <div className="mt-1.5 grid grid-cols-2 rounded-xl border border-slate-300 p-1">
                {(["USD", "JOD"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={`rounded-lg py-1.5 text-xs font-bold ${
                      currency === c
                        ? "bg-indigo-600 text-white"
                        : "text-slate-600"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-bold text-slate-600">
              {isAr
                ? "اسم النطاق المطلوب (اختياري للمواقع، مطلوب للنطاقات)"
                : "Desired Domain Name (optional for websites, required for domains)"}
            </label>
            <input
              type="text"
              dir="ltr"
              value={domainName}
              onChange={(e) => setDomainName(e.target.value)}
              placeholder="e.g. mycompany.com or mybrand.jo"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Step 2: Client Details */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-extrabold text-slate-900">
            {isAr ? "2. بيانات العميل والمشروع" : "2. Your Contact & Project Details"}
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-600">
                {isAr ? "الاسم الكامل *" : "Full Name *"}
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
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
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600">
                {isAr ? "رقم الهاتف / واتساب *" : "Phone / WhatsApp *"}
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+962 7X XXX XXXX"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600">
                {isAr ? "اسم الشركة / العلامة (اختياري)" : "Company / Brand (optional)"}
              </label>
              <div className="relative mt-1.5">
                <Building2 className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ltr:left-3 rtl:right-3" />
                <input
                  type="text"
                  value={customerCompany}
                  onChange={(e) => setCustomerCompany(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 py-2.5 text-sm outline-none focus:border-indigo-500 ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3"
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-bold text-slate-600">
              {isAr ? "تفاصيل وملاحظات المشروع" : "Project Requirements / Notes"}
            </label>
            <textarea
              rows={3}
              value={projectNotes}
              onChange={(e) => setProjectNotes(e.target.value)}
              placeholder={
                isAr
                  ? "اذكر فكرة المشروع أو الصفحات المطلوبة أو أي ملاحظات إضافية..."
                  : "Tell us about your website, mobile app goals, preferred style, or timeline..."
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Step 3: Payment Method */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-extrabold text-slate-900">
            {isAr ? "3. اختر طريقة الدفع" : "3. Choose Payment Method"}
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {paymentMethods.map((pm) => {
              const Icon = paymentIcon(pm.code);
              const active = pm.code === paymentCode;
              return (
                <button
                  key={pm.code}
                  type="button"
                  onClick={() => setPaymentCode(pm.code)}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-start transition ${
                    active
                      ? "border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      active
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {isAr ? pm.name_ar : pm.name_en}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {isAr ? pm.description_ar : pm.description_en}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {activePaymentMethod && (
            <div className="mt-5 rounded-xl border border-indigo-100 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                {isAr ? "تعليمات الدفع" : "Payment Instructions"}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {isAr
                  ? activePaymentMethod.instructions_ar
                  : activePaymentMethod.instructions_en}
              </p>

              {Object.keys(activePaymentMethod.account_details || {}).length > 0 && (
                <div className="mt-3 grid gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs sm:grid-cols-2">
                  {Object.entries(activePaymentMethod.account_details).map(
                    ([k, v]) => (
                      <div key={k}>
                        <span className="font-semibold text-slate-500 uppercase">
                          {k.replace(/_/g, " ")}:
                        </span>{" "}
                        <span dir="ltr" className="font-bold text-slate-900">
                          {v}
                        </span>
                      </div>
                    )
                  )}
                </div>
              )}

              <div className="mt-4">
                <label className="block text-xs font-bold text-slate-600">
                  {isAr
                    ? "الرقم المرجعي للتحويل / الإيصال (اختياري الآن)"
                    : "Payment / Transfer Reference Number (optional now)"}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={txRef}
                  onChange={(e) => setTxRef(e.target.value)}
                  placeholder="e.g. CLIQ-123456, PayPal ID, eFAWATEERcom Receipt..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Summary Column */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-extrabold text-slate-900">
            {isAr ? "ملخص الطلب" : "Order Summary"}
          </h3>

          {selectedService && (
            <div className="mt-4 space-y-3 border-b border-slate-100 pb-4 text-sm">
              <div className="flex items-start justify-between gap-2">
                <span className="font-bold text-slate-900">
                  {isAr ? selectedService.title_ar : selectedService.title_en}
                </span>
                <span className="shrink-0 font-extrabold text-slate-900">
                  {currency === "JOD" ? `${price} JOD` : `$${price}`}
                </span>
              </div>
              {domainName && (
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>{isAr ? "النطاق" : "Domain"}</span>
                  <span dir="ltr" className="font-bold text-indigo-700">
                    {domainName}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>{isAr ? "مدة التسليم المتوقعة" : "Estimated Delivery"}</span>
                <span className="font-bold">
                  {selectedService.delivery_days} {labels["services.days"] || "days"}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>{isAr ? "طريقة الدفع" : "Payment Method"}</span>
                <span className="font-bold">
                  {activePaymentMethod
                    ? isAr
                      ? activePaymentMethod.name_ar
                      : activePaymentMethod.name_en
                    : "-"}
                </span>
              </div>
            </div>
          )}

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-sm font-bold text-slate-700">
              {isAr ? "الإجمالي" : "Total"}
            </span>
            <span className="text-3xl font-black text-indigo-700">
              {currency === "JOD" ? `${price} JOD` : `$${price} USD`}
            </span>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{labels["checkout.submit_btn"] || "Confirm Order & Submit"}</span>
          </button>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              {isAr
                ? "تأكيد فوري وتتبع مباشر لحالة الطلب والدفع"
                : "Instant confirmation & transparent payment tracking"}
            </span>
          </div>
        </div>
      </div>
    </form>
  );
}
