import Link from "next/link";
import { Bot, Mail, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { AiAgentTriggerButton } from "@/components/AiAgentWidget";
import type { Locale, PaymentMethodRecord, SiteSettings } from "@/lib/types";

interface FooterProps {
  locale: Locale;
  labels: Record<string, string>;
  settings: SiteSettings;
  paymentMethods: PaymentMethodRecord[];
}

export function Footer({
  locale,
  labels,
  settings,
  paymentMethods,
}: FooterProps) {
  const isAr = locale === "ar";
  return (
    <footer className="border-t border-[#B8925A]/25 bg-[#13223A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: "var(--brand-primary, #B8925A)" }}
              >
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="text-lg font-extrabold text-white">
                {labels["brand.name"] || "DigitalCraft"}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300/80">
              {labels["footer.about"]}
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-[#B8925A]/30 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#f3d5a5]">
              <ShieldCheck className="h-4 w-4" />
              <span>
                {isAr
                  ? "مواقع متوافقة مع SEO بنسبة 100%"
                  : "100% SEO-Engineered Architecture"}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {isAr ? "روابط سريعة" : "Quick Links"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}`} className="hover:text-white transition">
                  {labels["nav.home"]}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services`} className="hover:text-white transition">
                  {labels["nav.services"]}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/domains`} className="hover:text-white transition">
                  {labels["nav.domains"]}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/portfolio`} className="hover:text-white transition">
                  {labels["nav.portfolio"]}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/order`} className="hover:text-white transition">
                  {labels["nav.order_now"]}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-white transition">
                  {labels["nav.contact"]}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {isAr ? "طرق الدفع المعتمدة" : "Accepted Payments"}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {paymentMethods.map((pm) => (
                <span
                  key={pm.code}
                  className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-200"
                >
                  {isAr ? pm.name_ar : pm.name_en}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              {isAr
                ? "جميع الطلبات تشمل فاتورة رسمية وتتبعاً مباشراً لحالة الدفع."
                : "Every order includes an official reference and transparent payment tracking."}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {labels["nav.contact"]}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span dir="ltr">{settings.contact_phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span>{settings.contact_email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span>
                  {isAr ? settings.office_address_ar : settings.office_address_en}
                </span>
              </li>
              <li>
                <AiAgentTriggerButton
                  className="mt-2 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
                >
                  <Bot className="h-4 w-4" />
                  <span>
                    {labels["hero.cta_ai"] ||
                      (isAr ? "تحدث مع المساعد الذكي" : "Ask AI Assistant")}
                  </span>
                </AiAgentTriggerButton>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-[11px] leading-relaxed text-slate-400">
          <strong className="text-slate-200">
            {isAr ? "إخلاء مسؤولية قانوني: " : "Legal Disclaimer: "}
          </strong>
          {labels["disclaimer.footer"] ||
            (isAr
              ? "جميع الخدمات والأسعار وفترات التسليم التقديرية ونتائج فحص النطاقات وإجابات المساعد الذكي المعروضة في هذا الموقع هي لأغراض معلوماتية عامة فقط ولا تشكل التزاماً تعاقدياً ملزماً إلا بعد التأكيد الكتابي الرسمي. جميع العلامات التجارية لبوابات الدفع مملوكة لأصحابها، والمواقع النموذجية والصور لأغراض العرض التوضيحي فقط."
              : "All services, estimated delivery timelines, prices, domain availability results, and AI Assistant responses shown on this website are provided for general informational purposes only and do not constitute a legally binding contract until confirmed in a written agreement. Third-party payment trademarks belong to their respective owners. Stock imagery and demo sites are for illustrative showcase only.")}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {labels["brand.name"] || "DigitalCraft"}.{" "}
            {labels["footer.rights"]}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/en" className="hover:text-slate-300">
              English
            </Link>
            <Link href="/ar" className="hover:text-slate-300">
              العربية
            </Link>
            <Link href="/admin" className="hover:text-slate-300">
              {isAr ? "لوحة الإدارة" : "Admin"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
