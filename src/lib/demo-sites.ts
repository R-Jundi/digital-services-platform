export interface DemoShowcaseItem {
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  priceEn: string;
  priceAr: string;
  badgeEn: string;
  badgeAr: string;
  image: string;
}

export interface RealDemoData {
  heroImage: string;
  brandEn: string;
  brandAr: string;
  navEn: string[];
  navAr: string[];
  ctaEn: string;
  ctaAr: string;
  itemsHeadingEn: string;
  itemsHeadingAr: string;
  items: DemoShowcaseItem[];
}

export const REAL_DEMO_DATA: Record<string, RealDemoData> = {
  "royal-heights-real-estate": {
    heroImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    brandEn: "Royal Heights Estates",
    brandAr: "رويال هايتس العقارية",
    navEn: ["Villas", "Penthouses", "Commercial", "Mortgage Calc", "Book Viewing"],
    navAr: ["الفلل", "البنتهاوس", "تجاري", "حاسبة التمويل", "احجز جولة"],
    ctaEn: "Explore Exclusive Properties",
    ctaAr: "استكشف العقارات الفاخرة",
    itemsHeadingEn: "Featured Luxury Residences",
    itemsHeadingAr: "أبرز العقارات الفاخرة المتاحة",
    items: [
      {
        titleEn: "Abdoun Panoramic Villa",
        titleAr: "فيلا بانورامية — عبدون",
        subtitleEn: "6 Beds • 7 Baths • Infinity Pool • 920 m²",
        subtitleAr: "6 غرف نوم • 7 حمامات • مسبح خاص • 920 م²",
        priceEn: "$1,450,000",
        priceAr: "1,030,000 د.أ",
        badgeEn: "Featured Villa",
        badgeAr: "فيلا مميزة",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Dabouq Modern Residence",
        titleAr: "فيلا عصرية — دابوق",
        subtitleEn: "5 Beds • Smart Home • Private Garden • 780 m²",
        subtitleAr: "5 غرف نوم • منزل ذكي • حديقة خاصة • 780 م²",
        priceEn: "$1,120,000",
        priceAr: "795,000 د.أ",
        badgeEn: "New Listing",
        badgeAr: "إضافة جديدة",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Fifth Circle Sky Penthouse",
        titleAr: "بنتهاوس فاخر — الدوار الخامس",
        subtitleEn: "4 Beds • Rooftop Terrace • Concierge • 480 m²",
        subtitleAr: "4 غرف نوم • تراس علوي • خدمات فندقية • 480 م²",
        priceEn: "$690,000",
        priceAr: "490,000 د.أ",
        badgeEn: "Ready to Move",
        badgeAr: "جاهز للسكن",
        image:
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  "velvet-boutique-ecommerce": {
    heroImage:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    brandEn: "VELVET & LOOM",
    brandAr: "فيلفيت آند لوم",
    navEn: ["New Arrivals", "Women", "Men", "Accessories", "Sale"],
    navAr: ["وصل حديثاً", "نسائي", "رجالي", "إكسسوارات", "عروض"],
    ctaEn: "Shop Autumn Collection",
    ctaAr: "تسوق تشكيلة الخريف",
    itemsHeadingEn: "Trending Season Picks",
    itemsHeadingAr: "الأكثر مبيعاً هذا الموسم",
    items: [
      {
        titleEn: "Cashmere Tailored Coat",
        titleAr: "معطف كشمير فاخر",
        subtitleEn: "Italian Wool Blend • Sizes XS–XL • Express Delivery",
        subtitleAr: "صوف إيطالي فاخر • مقاسات XS–XL • توصيل سريع",
        priceEn: "$245",
        priceAr: "174 د.أ",
        badgeEn: "Best Seller",
        badgeAr: "الأكثر مبيعاً",
        image:
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Silk Evening Ensemble",
        titleAr: "طقم حرير مسائي أنيق",
        subtitleEn: "Limited Edition • Gift Box Included",
        subtitleAr: "إصدار محدود • تغليف هدايا فاخر",
        priceEn: "$189",
        priceAr: "134 د.أ",
        badgeEn: "New Arrival",
        badgeAr: "وصل حديثاً",
        image:
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Signature Studio Capsule",
        titleAr: "تشكيلة الاستوديو الحصرية",
        subtitleEn: "Curated 3-Piece Wardrobe • Free Exchange",
        subtitleAr: "مجموعة منسقة من 3 قطع • استبدال مجاني",
        priceEn: "$320",
        priceAr: "227 د.أ",
        badgeEn: "-15% Bundle",
        badgeAr: "خصم 15%",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  "saffron-kitchen-ordering-app": {
    heroImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    brandEn: "Saffron Kitchen",
    brandAr: "سافرون كيتشن",
    navEn: ["Menu", "Family Platters", "Live Tracking", "Loyalty Rewards", "Order Now"],
    navAr: ["القائمة", "وجبات عائلية", "تتبع الطلب", "نقاط الولاء", "اطلب الآن"],
    ctaEn: "Order Fresh Now — 30 Min Delivery",
    ctaAr: "اطلب الآن — توصيل خلال 30 دقيقة",
    itemsHeadingEn: "Chef's Signature Dishes",
    itemsHeadingAr: "أشهر أطباق الشيف",
    items: [
      {
        titleEn: "Charcoal Mixed Grill Platter",
        titleAr: "مشاوي مشكلة على الفحم",
        subtitleEn: "Served with saffron rice, grilled veggies & garlic sauce",
        subtitleAr: "تقدم مع أرز بالزعفران وخضار مشوية وصلصة ثوم",
        priceEn: "$24",
        priceAr: "17 د.أ",
        badgeEn: "Chef's Choice",
        badgeAr: "اختيار الشيف",
        image:
          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Mediterranean Harvest Bowl",
        titleAr: "طبق البحر المتوسط الصحي",
        subtitleEn: "Fresh greens, pomegranate, halloumi & olive dressing",
        subtitleAr: "خضروات طازجة ورمان وحلوم مشوي بزيت الزيتون",
        priceEn: "$14",
        priceAr: "10 د.أ",
        badgeEn: "Healthy Pick",
        badgeAr: "خيار صحي",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Royal Levant Feast Box",
        titleAr: "صندوق الضيافة الشامية العائلي",
        subtitleEn: "Serves 4–5 • Appetizers, Mains & Kunafa Dessert",
        subtitleAr: "يكفي 4–5 أشخاص • مقبلات وأطباق رئيسية وكنافة",
        priceEn: "$48",
        priceAr: "34 د.أ",
        badgeEn: "Family Deal",
        badgeAr: "عرض عائلي",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  "al-shifa-medical-clinic": {
    heroImage:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    brandEn: "Al-Shifa Specialty Clinics",
    brandAr: "عيادات الشفاء التخصصية",
    navEn: ["Departments", "Doctors", "Book Appointment", "Insurance", "Patient Portal"],
    navAr: ["الأقسام الطبية", "الأطباء", "حجز موعد", "التأمين", "بوابة المريض"],
    ctaEn: "Book an Appointment Online",
    ctaAr: "احجز موعدك أونلاين الآن",
    itemsHeadingEn: "Centers of Excellence",
    itemsHeadingAr: "أقسامنا الطبية التخصصية",
    items: [
      {
        titleEn: "Digital Dentistry & Implants",
        titleAr: "طب وزراعة الأسنان الرقمي",
        subtitleEn: "3D Smile Design • Painless Laser Care • Same-Day Crowns",
        subtitleAr: "تصميم ابتسامة ثلاثي الأبعاد • عناية بالليزر بدون ألم",
        priceEn: "Consultation $35",
        priceAr: "الكشفية 25 د.أ",
        badgeEn: "Top Rated",
        badgeAr: "الأعلى تقييماً",
        image:
          "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Executive Preventive Checkup",
        titleAr: "الفحص الطبي الشامل",
        subtitleEn: "Full Lab Panel • Cardiac Screening • Same-Day Report",
        subtitleAr: "فحوصات مخبرية شاملة • تخطيط قلب • تقرير بنفس اليوم",
        priceEn: "Package $140",
        priceAr: "الباقة 99 د.أ",
        badgeEn: "Same-Day Results",
        badgeAr: "نتائج فورية",
        image:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Dermatology & Laser Center",
        titleAr: "مركز الجلدية والليزر",
        subtitleEn: "Board-Certified Specialists • FDA-Cleared Equipment",
        subtitleAr: "أطباء استشاريون • أحدث الأجهزة المعتمدة عالمياً",
        priceEn: "Consultation $40",
        priceAr: "الكشفية 28 د.أ",
        badgeEn: "24 Specialists",
        badgeAr: "24 طبيب اختصاص",
        image:
          "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  "meridian-corporate-advisory": {
    heroImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    brandEn: "MERIDIAN ADVISORY",
    brandAr: "مجموعة ميريديان للاستشارات",
    navEn: ["Practice Areas", "Leadership", "Insights", "Case Studies", "Contact"],
    navAr: ["مجالات العمل", "القيادة", "دراسات ومقالات", "قصص نجاح", "اتصل بنا"],
    ctaEn: "Schedule Executive Briefing",
    ctaAr: "احجز جلسة استشارية تنفيذية",
    itemsHeadingEn: "Core Advisory Practices",
    itemsHeadingAr: "خدماتنا الاستشارية الاستراتيجية",
    items: [
      {
        titleEn: "M&A & Corporate Structuring",
        titleAr: "الاندماج والاستحواذ وهيكلة الشركات",
        subtitleEn: "Cross-border transactions across Jordan, UAE & KSA",
        subtitleAr: "صفقات إقليمية في الأردن والإمارات والسعودية",
        priceEn: "Enterprise",
        priceAr: "للشركات الكبرى",
        badgeEn: "140+ Clients",
        badgeAr: "+140 شركة",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Regulatory & Tax Strategy",
        titleAr: "الامتثال التنظيمي والاستراتيجية الضريبية",
        subtitleEn: "Regional compliance frameworks and governance audits",
        subtitleAr: "أطر الامتثال الإقليمي وتدقيق الحوكمة المؤسسية",
        priceEn: "Retainer",
        priceAr: "عقود سنوية",
        badgeEn: "MENA Coverage",
        badgeAr: "تغطية إقليمية",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Capital Raising & Investor Desk",
        titleAr: "جذب الاستثمارات وهيكلة التمويل",
        subtitleEn: "Pitch architecture, due diligence & institutional funding",
        subtitleAr: "تجهيز جولات التمويل والفحص النافي للجهالة",
        priceEn: "Advisory",
        priceAr: "استشارات خاصة",
        badgeEn: "$400M+ Advised",
        badgeAr: "+400 مليون دولار",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  "ledgerpulse-fintech-saas": {
    heroImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    brandEn: "LedgerPulse Cloud",
    brandAr: "ليدجر بالس السحابي",
    navEn: ["Dashboard", "Invoicing", "eFAWATEERcom", "Pricing", "API Docs"],
    navAr: ["لوحة التحكم", "الفوترة", "إي فواتيركم", "الأسعار", "واجهة API"],
    ctaEn: "Start 14-Day Free Trial",
    ctaAr: "ابدأ التجربة المجانية 14 يوماً",
    itemsHeadingEn: "Built for Modern Finance Teams",
    itemsHeadingAr: "مصمم لفرق المالية والأعمال الحديثة",
    items: [
      {
        titleEn: "Live Cashflow & Revenue Radar",
        titleAr: "مراقبة التدفق النقدي والإيرادات",
        subtitleEn: "Real-time multi-currency USD & JOD reconciliation",
        subtitleAr: "مطابقة فورية متعددة العملات بالدولار والدينار",
        priceEn: "$49 / mo",
        priceAr: "35 د.أ / شهرياً",
        badgeEn: "99.98% Uptime",
        badgeAr: "توفر 99.98%",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Instant CliQ & eFAWATEERcom Links",
        titleAr: "روابط دفع CliQ و eFAWATEERcom",
        subtitleEn: "Automated invoice reminders & instant receipt matching",
        subtitleAr: "تذكير تلقائي بالفواتير ومطابقة فورية للإيصالات",
        priceEn: "$99 / mo",
        priceAr: "70 د.أ / شهرياً",
        badgeEn: "3x Faster Pay",
        badgeAr: "تحصيل أسرع 3x",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Multi-Branch Enterprise Suite",
        titleAr: "باقة الشركات متعددة الفروع",
        subtitleEn: "Role-based permissions, audit logs & ERP webhooks",
        subtitleAr: "صلاحيات مخصصة وسجل تدقيق وربط مباشر مع ERP",
        priceEn: "$249 / mo",
        priceAr: "177 د.أ / شهرياً",
        badgeEn: "Enterprise",
        badgeAr: "للمؤسسات",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
};

export function getRealDemoData(slug: string, fallbackTitleEn: string, fallbackTitleAr: string): RealDemoData {
  if (REAL_DEMO_DATA[slug]) return REAL_DEMO_DATA[slug];
  return {
    heroImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    brandEn: fallbackTitleEn,
    brandAr: fallbackTitleAr,
    navEn: ["Overview", "Services", "Showcase", "Pricing", "Contact"],
    navAr: ["نظرة عامة", "الخدمات", "الأعمال", "الأسعار", "اتصل بنا"],
    ctaEn: "Explore Live Demo",
    ctaAr: "استعرض النموذج التفاعلي",
    itemsHeadingEn: "Featured Modules",
    itemsHeadingAr: "أبرز المزايا والأقسام",
    items: [
      {
        titleEn: "Custom Responsive Storefront",
        titleAr: "واجهة متجاوبة فائقة السرعة",
        subtitleEn: "Engineered for Google SEO & mobile conversion",
        subtitleAr: "مصممة لتصدر نتائج جوجل وتجربة مثالية على الجوال",
        priceEn: "Included",
        priceAr: "مشمول",
        badgeEn: "SEO Ready",
        badgeAr: "متوافق مع SEO",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Bilingual EN & AR Experience",
        titleAr: "دعم كامل للعربية والإنجليزية",
        subtitleEn: "Seamless RTL & LTR switching with admin CMS",
        subtitleAr: "تبديل سلس بين اللغتين مع لوحة تحكم كاملة",
        priceEn: "Included",
        priceAr: "مشمول",
        badgeEn: "EN / AR",
        badgeAr: "عربي / إنجليزي",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      },
      {
        titleEn: "Integrated Online Payments",
        titleAr: "تكامل كامل مع بوابات الدفع",
        subtitleEn: "PayPal, Visa, CliQ, Bank Transfer & eFAWATEERcom",
        subtitleAr: "PayPal و Visa و CliQ والتحويل البنكي و eFAWATEERcom",
        priceEn: "Included",
        priceAr: "مشمول",
        badgeEn: "Multi-Pay",
        badgeAr: "دفع متعدد",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      },
    ],
  };
}
