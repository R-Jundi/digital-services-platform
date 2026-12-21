"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { getRealDemoData } from "@/lib/demo-sites";
import type { Locale, PortfolioRecord } from "@/lib/types";

export function RealSampleWebsiteView({
  item,
  locale,
  disclaimerText,
  standalone = false,
}: {
  item: PortfolioRecord;
  locale: Locale;
  disclaimerText?: string;
  standalone?: boolean;
}) {
  const isAr = locale === "ar";
  const demo = getRealDemoData(item.slug, item.title_en, item.title_ar);
  const accent = item.preview_theme.accent || "#4f46e5";
  const primary = item.preview_theme.primary || "#0f172a";

  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const navLinks = isAr ? demo.navAr : demo.navEn;
  const brand = isAr ? demo.brandAr : demo.brandEn;
  const industry = isAr ? item.client_industry_ar : item.client_industry_en;
  const heroTitle = isAr
    ? item.preview_theme.heroTitleAr || item.title_ar
    : item.preview_theme.heroTitleEn || item.title_en;
  const heroSub = isAr
    ? item.preview_theme.heroSubtitleAr || item.summary_ar
    : item.preview_theme.heroSubtitleEn || item.summary_en;

  const sectionAnchors = [
    "#demo-catalog",
    "#demo-about",
    "#demo-reviews",
    "#demo-contact",
    "#demo-contact",
  ];

  const demoEmail = `hello@${item.slug.replace(/[^a-z0-9-]/gi, "")}.demo`;
  const demoPhone = "+962 6 500 8420";
  const demoAddress = isAr
    ? "عمّان — العبدلي، برج الأعمال الرئيسي، الطابق 14"
    : "Al-Abdali Boulevard, Executive Tower, Floor 14, Amman";
  const demoHours = isAr
    ? "الأحد – الخميس: 9:00 صباحاً – 6:00 مساءً"
    : "Sun – Thu: 9:00 AM – 6:00 PM";

  const reviews = isAr
    ? [
        {
          name: "طارق المنصور",
          role: "مدير تنفيذي",
          text: `تجربة استثنائية مع فريق ${brand}. سرعة في التنفيذ، دقة عالية في التفاصيل، وخدمة عملاء احترافية في كل مرحلة.`,
        },
        {
          name: "لينا حداد",
          role: "عميلة مميزة",
          text: `أفضل تجربة حجز وتواصل أونلاين. كل التفاصيل واضحة والرد فوري والنتيجة فاقت توقعاتنا بكثير.`,
        },
        {
          name: "كريم العلي",
          role: "شريك مؤسس",
          text: `مستوى عالٍ من الجودة والاحترافية والموثوقية. نوصي بالتعامل مع ${brand} لكل من يبحث عن التميز.`,
        },
      ]
    : [
        {
          name: "Tariq Al-Mansour",
          role: "Managing Director",
          text: `An exceptional experience with ${brand}. Fast turnaround, meticulous attention to detail, and responsive client service at every step.`,
        },
        {
          name: "Lina Haddad",
          role: "Verified Client",
          text: `Seamless online experience from start to finish. Clear details, transparent pricing, and results that exceeded our expectations.`,
        },
        {
          name: "Karim Al-Ali",
          role: "Co-Founder",
          text: `Unmatched quality and professionalism. We confidently recommend ${brand} to anyone looking for reliable excellence.`,
        },
      ];

  const defaultDisclaimer = isAr
    ? "إخلاء مسؤولية قانوني: هذا الموقع النموذجي وجميع الصور والعلامات والأسعار والأرقام المعروضة فيه هي لأغراض العرض التسويقي والتوضيحي فقط ولا تمثل أي جهة تجارية فعلية أو التزاماً تعاقدياً."
    : "Legal Disclaimer: This demonstration website and all names, images, prices, and figures displayed herein are illustrative concept samples for marketing showcase purposes only and do not represent any real third-party business or binding offer.";

  function handleSelectCard(title: string) {
    const next = selectedCard === title ? null : title;
    setSelectedCard(next);
    if (next) {
      setContactMessage(
        isAr
          ? `أرغب بالحصول على مزيد من التفاصيل حول: ${next}`
          : `I would like more details about: ${next}`,
      );
    }
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) return;
    setSubmitted(true);
  }

  return (
    <div
      id="demo-top"
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen scroll-smooth bg-slate-950 text-slate-100"
    >
      {/* Standalone Website Own Sticky Header */}
      <header
        className={`${standalone ? "sticky top-0 z-40" : ""} border-b border-white/10 backdrop-blur-md`}
        style={{ backgroundColor: `${primary}f2` }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#demo-top" className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-black text-white shadow"
              style={{ backgroundColor: accent }}
            >
              {brand.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <div className="text-base font-black leading-tight tracking-tight text-white">
                {brand}
              </div>
              <div className="text-[10px] font-medium text-white/65">
                {industry}
              </div>
            </div>
          </a>

          <nav
            aria-label="Website Navigation"
            className="hidden flex-wrap items-center gap-6 text-xs font-semibold text-white/85 md:flex"
          >
            {navLinks.map((label, i) => (
              <a
                key={i}
                href={sectionAnchors[i] || "#demo-contact"}
                className="transition hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {standalone && (
              <Link
                href={`/${isAr ? "en" : "ar"}/demo/${encodeURIComponent(item.slug)}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/90 transition hover:bg-white/15"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{isAr ? "EN" : "العربية"}</span>
              </Link>
            )}
            {standalone ? (
              <a
                href="#demo-contact"
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white shadow transition hover:opacity-90"
                style={{ backgroundColor: accent }}
              >
                <span>{isAr ? "تواصل معنا" : "Get in Touch"}</span>
                <ArrowRight className={`h-3.5 w-3.5 ${isAr ? "rotate-180" : ""}`} />
              </a>
            ) : (
              <Link
                href={`/${locale}/order?sample=${encodeURIComponent(item.slug)}`}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-white shadow transition hover:opacity-90"
                style={{ backgroundColor: accent }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isAr ? "اطلب موقعاً مشابهاً" : "Build This Site"}</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Full-Bleed Real Photography Hero */}
      <section className="relative min-h-[440px] w-full overflow-hidden">
        <img
          src={demo.heroImage}
          alt={brand}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/70 to-slate-950/35" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-6 py-20 sm:py-28">
          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold text-white shadow"
            style={{ backgroundColor: accent }}
          >
            <Star className="h-3 w-3 fill-white" />
            {industry}
          </span>

          <h1 className="mt-5 max-w-2xl text-3xl font-black leading-tight text-white sm:text-5xl">
            {heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {heroSub}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#demo-catalog"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs font-bold text-white shadow-lg transition hover:opacity-90 sm:text-sm"
              style={{ backgroundColor: accent }}
            >
              <span>{isAr ? demo.ctaAr : demo.ctaEn}</span>
              <ArrowRight className={`h-4 w-4 ${isAr ? "rotate-180" : ""}`} />
            </a>
            <a
              href="#demo-contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20 sm:text-sm"
            >
              <span>{isAr ? "احجز استشارة / تواصل" : "Book Consultation"}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="border-y border-white/10 bg-slate-900/90 px-6 py-7">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-6 text-center">
          {(item.preview_theme.stats || []).slice(0, 3).map((st, idx) => (
            <div key={idx}>
              <div className="text-2xl font-black text-white sm:text-3xl">
                {st.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                {isAr ? st.labelAr : st.labelEn}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Real Image Catalog / Featured Offerings */}
      <section id="demo-catalog" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: accent }}
            >
              {isAr ? "مختاراتنا المميزة" : "Featured Selection"}
            </p>
            <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
              {isAr ? demo.itemsHeadingAr : demo.itemsHeadingEn}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              {isAr
                ? `اكتشف أحدث الخيارات والعروض المختارة بعناية من ${brand} مع تفاصيل واضحة وأسعار شفافة.`
                : `Explore carefully curated offerings from ${brand} with transparent pricing and instant inquiry.`}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            {isAr ? "جودة مضمونة وخدمة فورية" : "Verified Quality & Instant Support"}
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {demo.items.map((card, idx) => {
            const title = isAr ? card.titleAr : card.titleEn;
            const picked = selectedCard === title;
            return (
              <div
                key={idx}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-lg transition hover:-translate-y-1 hover:border-white/25"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow"
                    style={{ backgroundColor: accent }}
                  >
                    {isAr ? card.badgeAr : card.badgeEn}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-extrabold text-white">{title}</h3>
                    <span className="shrink-0 text-sm font-black text-emerald-400">
                      {isAr ? card.priceAr : card.priceEn}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {isAr ? card.subtitleAr : card.subtitleEn}
                  </p>
                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectCard(title)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-white/15"
                    >
                      {picked ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          <span>{isAr ? "تم الاختيار" : "Selected"}</span>
                        </>
                      ) : (
                        <span>{isAr ? "اختيار هذا الخيار" : "Select Option"}</span>
                      )}
                    </button>
                    <a
                      href="#demo-contact"
                      onClick={() => handleSelectCard(title)}
                      className="inline-flex items-center justify-center rounded-xl px-3.5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
                      style={{ backgroundColor: accent }}
                    >
                      {isAr ? "استفسار" : "Inquire"}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* About & Why Choose Us Section */}
      <section
        id="demo-about"
        className="border-y border-white/10 bg-slate-900/60 py-16"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: accent }}
            >
              {isAr ? `عن ${brand}` : `About ${brand}`}
            </p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              {isAr
                ? "معايير عالية من الجودة والخبرة لخدمة عملائنا بأفضل صورة"
                : "Built on Excellence, Precision & Dedicated Client Care"}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {heroSub}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {(isAr ? item.highlights_ar : item.highlights_en).map((h, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-xs font-semibold text-slate-200"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    style={{ color: accent }}
                  />
                  <span>{h}</span>
                </div>
              ))}
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-xs font-semibold text-slate-200">
                <Award className="h-4 w-4 shrink-0" style={{ color: accent }} />
                <span>
                  {isAr ? "فريق متخصص وخدمة سريعة" : "Dedicated Specialist Team"}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {demo.items.slice(0, 2).map((imgCard, idx) => (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-2xl border border-white/10 shadow-xl ${
                    idx === 1 ? "mt-6" : ""
                  }`}
                >
                  <img
                    src={imgCard.image}
                    alt={isAr ? imgCard.titleAr : imgCard.titleEn}
                    className="h-56 w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Reviews Section */}
      <section id="demo-reviews" className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: accent }}
          >
            {isAr ? "آراء عملائنا" : "Client Testimonials"}
          </p>
          <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
            {isAr ? `لماذا يثق العملاء بـ ${brand}` : `Trusted by Clients Across the Region`}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-md"
            >
              <div className="flex gap-1 text-amber-400">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                “{rev.text}”
              </p>
              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="text-sm font-bold text-white">{rev.name}</div>
                <div className="text-xs text-slate-400">{rev.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact / Booking Section */}
      <section
        id="demo-contact"
        className="border-t border-white/10 bg-slate-900/70 py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: accent }}
            >
              {isAr ? "تواصل مباشر" : "Direct Contact"}
            </p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              {isAr ? `تواصل مع فريق ${brand}` : `Get in Touch With ${brand}`}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {isAr
                ? "فريقنا جاهز للإجابة عن استفساراتكم وتقديم عروض مخصصة ومواعيد فورية."
                : "Our specialists are ready to answer your questions, schedule appointments, and tailor an offer for you."}
            </p>

            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
                <span dir="ltr">{demoPhone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
                <span dir="ltr">{demoEmail}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
                <span>{demoAddress}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
                <span>{demoHours}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 shadow-xl sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                  <h3 className="mt-3 text-lg font-extrabold text-white">
                    {isAr ? "تم استلام رسالتك بنجاح" : "Inquiry Received Successfully"}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {isAr
                      ? `شكراً لتواصلك مع ${brand}. سيتواصل معك أحد مختصينا قريباً.`
                      : `Thank you for contacting ${brand}. A specialist will respond shortly.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setContactName("");
                      setContactEmail("");
                      setContactMessage("");
                    }}
                    className="mt-5 rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                  >
                    {isAr ? "إرسال رسالة أخرى" : "Send Another Message"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                        {isAr ? "الاسم الكامل" : "Full Name"}
                      </label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={isAr ? "أدخل اسمك" : "Your full name"}
                        className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/40 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                        {isAr ? "البريد الإلكتروني" : "Email Address"}
                      </label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/40 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      {isAr ? "تفاصيل الطلب أو الاستفسار" : "Your Message / Inquiry"}
                    </label>
                    <textarea
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder={
                        isAr
                          ? "أخبرنا بما تبحث عنه وسنساعدك فوراً..."
                          : "Tell us what you are looking for..."
                      }
                      className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:opacity-90"
                    style={{ backgroundColor: accent }}
                  >
                    <Send className="h-4 w-4" />
                    <span>{isAr ? "إرسال الطلب" : "Send Inquiry"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Website Own Multi-Column Footer */}
      <footer
        className="border-t border-white/10 text-slate-300"
        style={{ backgroundColor: primary }}
      >
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black text-white"
                  style={{ backgroundColor: accent }}
                >
                  {brand.slice(0, 2).toUpperCase()}
                </span>
                <span className="text-base font-black text-white">{brand}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300/80">
                {heroSub}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                {isAr ? "روابط الموقع" : "Quick Links"}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-300/85">
                <li>
                  <a href="#demo-top" className="hover:text-white">
                    {isAr ? "الرئيسية" : "Home"}
                  </a>
                </li>
                <li>
                  <a href="#demo-catalog" className="hover:text-white">
                    {isAr ? demo.itemsHeadingAr : demo.itemsHeadingEn}
                  </a>
                </li>
                <li>
                  <a href="#demo-about" className="hover:text-white">
                    {isAr ? "من نحن" : "About Us"}
                  </a>
                </li>
                <li>
                  <a href="#demo-reviews" className="hover:text-white">
                    {isAr ? "آراء العملاء" : "Testimonials"}
                  </a>
                </li>
                <li>
                  <a href="#demo-contact" className="hover:text-white">
                    {isAr ? "اتصل بنا" : "Contact"}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                {isAr ? "الأقسام والخدمات" : "Explore"}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-300/85">
                {navLinks.map((n, i) => (
                  <li key={i}>
                    <a
                      href={sectionAnchors[i] || "#demo-catalog"}
                      className="hover:text-white"
                    >
                      {n}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                {isAr ? "معلومات التواصل" : "Contact Details"}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-300/85">
                <li dir="ltr">{demoPhone}</li>
                <li dir="ltr">{demoEmail}</li>
                <li>{demoAddress}</li>
                <li>{demoHours}</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-2 rounded-xl border border-white/10 bg-black/25 p-3 text-[11px] leading-relaxed text-slate-300/80">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
            <p>{disclaimerText || defaultDisclaimer}</p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} {brand}.{" "}
            {isAr ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </div>
        </div>
      </footer>
    </div>
  );
}
