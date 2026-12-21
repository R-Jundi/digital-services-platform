import type Database from "better-sqlite3";
import bcrypt from "bcryptjs";

const DEFAULT_SETTINGS: Array<[string, string, string]> = [
  ["ai_agent_name_en", "DigitalCraft AI Assistant", "ai"],
  ["ai_agent_name_ar", "المساعد الذكي — ديجيتال كرافت", "ai"],
  [
    "ai_welcome_en",
    "Hi! I'm your AI Assistant. Ask me anything about our websites, mobile apps, domains, pricing, SEO, or payment methods — or leave your details so our team can follow up with a custom quote!",
    "ai",
  ],
  [
    "ai_welcome_ar",
    "مرحباً! أنا المساعد الذكي. اسألني أي شيء عن تصميم المواقع أو تطبيقات الجوال أو حجز النطاقات أو الأسعار وطرق الدفع — أو اترك بياناتك ليتواصل معك فريقنا بعرض مخصص!",
    "ai",
  ],
  ["ai_custom_knowledge", "", "ai"],
  ["ai_openai_model", "gpt-4o-mini", "ai"],
  ["theme_mode", "consult", "theme"],
  ["theme_preset", "business_consult", "theme"],
  ["theme_primary", "#B8925A", "theme"],
  ["theme_accent", "#13223A", "theme"],
  ["theme_hero_from", "#95938D", "theme"],
  ["theme_hero_to", "#7D7B75", "theme"],
  ["layout_width", "wide", "theme"],
  ["layout_line_mode", "single", "theme"],
  ["layout_card_view", "grid_3", "theme"],
  ["pricing_discount_percent", "0", "pricing"],
  ["pricing_promo_en", "", "pricing"],
  ["pricing_promo_ar", "", "pricing"],
  ["contact_email", "info@digitalcraft.jo", "contact"],
  ["contact_phone", "+962 77 776 6212", "contact"],
  ["office_address_en", "Amman, Jordan — Serving Clients Worldwide", "contact"],
  ["office_address_ar", "عمّان، الأردن — نخدم العملاء حول العالم", "contact"],
  ["default_currency", "USD", "general"],
  ["jod_rate", "0.71", "general"],
  [
    "seo_site_url",
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    "seo",
  ],
  [
    "seo_title_en",
    "DigitalCraft Studio | High-SEO Websites, Mobile Apps & Domain Registration",
    "seo",
  ],
  [
    "seo_title_ar",
    "ديجيتال كرافت ستوديو | تصميم مواقع متصدرة لمحركات البحث، تطبيقات جوال وحجز نطاقات",
    "seo",
  ],
  [
    "seo_description_en",
    "Launch high-SEO websites, iOS & Android mobile applications, and premium .com/.jo domains. Bilingual Arabic & English agency with flexible payments via PayPal, Visa, CliQ, Bank Transfer & eFAWATEERcom.",
    "seo",
  ],
  [
    "seo_description_ar",
    "أطلق موقعك الإلكتروني المتصدر لمحركات البحث وتطبيقات iOS و Android واحجز نطاقك المميز (.com و .jo) بسهولة مع خيارات دفع مرنة عبر PayPal و Visa و CliQ والتحويل البنكي و eFAWATEERcom.",
    "seo",
  ],
  [
    "seo_keywords_en",
    "web design Jordan, build website, mobile app development, buy domain, .jo domain, SEO website, bilingual website, e-commerce development, CliQ payment, eFAWATEERcom",
    "seo",
  ],
  [
    "seo_keywords_ar",
    "تصميم مواقع الكترونية، برمجة تطبيقات الجوال، شراء دومين، حجز نطاق، تحسين محركات البحث SEO، متجر الكتروني، الأردن، عمّان، كليك، إي فواتيركم",
    "seo",
  ],
  ["og_image_url", "", "seo"],
  ["google_analytics_id", "", "seo"],
];

const DEFAULT_LABELS: Array<[string, string, string, string, string]> = [
  // Branding & Nav
  ["brand.name", "nav", "DigitalCraft", "ديجيتال كرافت", "Primary brand name shown in header and footer"],
  ["brand.tagline", "nav", "Web, Mobile & Domains", "مواقع، تطبيقات ونطاقات", "Short brand subtitle"],
  ["nav.home", "nav", "Home", "الرئيسية", "Navigation link: Home"],
  ["nav.services", "nav", "Services", "الخدمات", "Navigation link: Services"],
  ["nav.domains", "nav", "Domains", "النطاقات", "Navigation link: Domains"],
  ["nav.portfolio", "nav", "Sample Websites", "نماذج الأعمال", "Navigation link: Sample Websites"],
  ["nav.contact", "nav", "Contact Us", "اتصل بنا", "Navigation link: Contact Us"],
  ["nav.order_now", "nav", "Start Project", "ابدأ مشروعك", "Primary header CTA button"],

  // Hero
  ["hero.badge", "hero", "High-SEO Digital Solutions • EN & AR", "حلول رقمية متصدرة لمحركات البحث • عربي وإنجليزي", "Top badge above hero headline"],
  ["hero.title", "hero", "Build High-Ranking Websites, Mobile Apps & Own Your Domain", "نبني مواقع متصدرة لمحركات البحث، تطبيقات جوال، ونحجز نطاقك", "Main H1 hero headline"],
  ["hero.subtitle", "hero", "From lightning-fast bilingual websites to native-grade iOS & Android apps and instant domain registration — engineered for Google SEO, conversion, and scale.", "من المواقع ثنائية اللغة فائقة السرعة إلى تطبيقات iOS و Android الاحترافية وحجز النطاقات — مصممة لتصدر نتائج جوجل وزيادة مبيعاتك.", "Hero description paragraph"],
  ["hero.cta_primary", "hero", "Explore Services & Pricing", "استكشف الخدمات والأسعار", "Hero primary button"],
  ["hero.cta_secondary", "hero", "View Sample Websites", "شاهد نماذج المواقع", "Hero secondary button"],
  ["hero.cta_ai", "hero", "Ask AI Assistant", "تحدث مع المساعد الذكي", "Hero AI Assistant button"],
  ["ai.tooltip", "common", "Ask AI Assistant", "تحدث مع المساعد الذكي", "Floating AI Assistant button label"],

  // Trust / Stats
  ["stats.projects_value", "hero", "180+", "+180", "Metric 1 value"],
  ["stats.projects_label", "hero", "Websites & Apps Launched", "موقع وتطبيق تم إطلاقه", "Metric 1 label"],
  ["stats.seo_value", "hero", "98/100", "98/100", "Metric 2 value"],
  ["stats.seo_label", "hero", "Avg. Lighthouse SEO Score", "متوسط تقييم SEO", "Metric 2 label"],
  ["stats.delivery_value", "hero", "7 Days", "7 أيام", "Metric 3 value"],
  ["stats.delivery_label", "hero", "Fast Turnaround Launch", "سرعة التسليم والإطلاق", "Metric 3 label"],
  ["stats.support_value", "hero", "24/7", "24/7", "Metric 4 value"],
  ["stats.support_label", "hero", "AI Assistant & Team Follow-Up", "مساعد ذكي ومتابعة مستمرة", "Metric 4 label"],

  // Homepage Editorial Statement & Pillars
  ["home.statement_title", "homepage", "ZERO TECHNICAL HASSLE NEEDED", "لا حاجة لخبرة برمجية — نطلق مشروعك بالكامل", "Homepage statement heading (left column)"],
  ["home.statement_lead", "homepage", "We combine executive design, #1 Google SEO architecture, iOS & Android mobile apps, and domain registration with local & global payments under one roof.", "نجمع بين التصميم الفاخر وهندسة محركات البحث SEO وتطبيقات الجوال وحجز النطاقات مع بوابات الدفع المحلية والعالمية في منصة واحدة متكاملة.", "Homepage statement lead paragraph"],
  ["home.statement_body", "homepage", "Manage every headline, service package, and sample website live in English & Arabic while our built-in AI Assistant answers client questions 24/7.", "تحكم بموقعك بالكامل بالعربية والإنجليزية عبر لوحة إدارة فورية ومساعد ذكي يرد على استفسارات عملائك على مدار الساعة.", "Homepage statement supporting paragraph"],
  ["home.pillar1_title", "homepage", "Engineered for #1 Google SEO", "هندسة SEO لتصدر جوجل", "Homepage feature card 1 title"],
  ["home.pillar1_desc", "homepage", "Server-rendered pages, bilingual hreflang tags, dynamic sitemaps, and JSON-LD schema out of the box.", "بنية SSR سريعة، وسوم hreflang ثنائية اللغة، خريطة موقع XML، وبيانات منظمة JSON-LD لكل صفحة.", "Homepage feature card 1 description"],
  ["home.pillar2_title", "homepage", "Websites, Apps & Domains Under One Roof", "مواقع وتطبيقات متكاملة", "Homepage feature card 2 title"],
  ["home.pillar2_desc", "homepage", "Launch your bilingual website, iOS/Android mobile app, and .com/.jo domain managed from one place.", "نربط موقعك وتطبيقك على iOS و Android ونطاقك الرسمي (.com / .jo) بلوحة تحكم واحدة.", "Homepage feature card 2 description"],
  ["home.pillar3_title", "homepage", "Flexible Local & Global Payments", "دفع مرن وإطلاق سريع", "Homepage feature card 3 title"],
  ["home.pillar3_desc", "homepage", "Checkout smoothly with PayPal, Visa/Mastercard, CliQ, Bank Transfer, or eFAWATEERcom.", "ادفع بسهولة عبر PayPal أو Visa أو CliQ أو التحويل البنكي أو eFAWATEERcom مع تتبع فوري.", "Homepage feature card 3 description"],

  // Services
  ["services.section_badge", "services", "Our Core Offerings", "خدماتنا الأساسية", "Services section badge"],
  ["services.section_title", "services", "Everything You Need to Launch & Grow Online", "كل ما تحتاجه لإطلاق وتوسيع حضورك الرقمي", "Services section title"],
  ["services.section_subtitle", "services", "Transparent packages for custom websites, mobile apps, and domain registration. Pay easily with PayPal, Visa, CliQ, Bank Transfer, or eFAWATEERcom.", "باقات واضحة لتصميم المواقع وتطبيقات الجوال وحجز النطاقات. ادفع بسهولة عبر PayPal أو Visa أو CliQ أو التحويل البنكي أو eFAWATEERcom.", "Services section subtitle"],
  ["services.tab_all", "services", "All Services", "جميع الخدمات", "Filter tab: All"],
  ["services.tab_website", "services", "Websites", "المواقع الإلكترونية", "Filter tab: Websites"],
  ["services.tab_mobile_app", "services", "Mobile Apps", "تطبيقات الجوال", "Filter tab: Mobile Apps"],
  ["services.tab_domain", "services", "Domains", "النطاقات", "Filter tab: Domains"],
  ["services.order_cta", "services", "Order This Package", "اطلب هذه الباقة", "Service card order button"],
  ["services.delivery_prefix", "services", "Delivery:", "مدة التسليم:", "Delivery time label"],
  ["services.days", "services", "days", "أيام", "Days unit"],

  // Domains
  ["domains.section_badge", "domains", "Domain Registration", "حجز وتسجيل النطاقات", "Domains section badge"],
  ["domains.section_title", "domains", "Find & Register Your Perfect Domain Name", "ابحث واحجز اسم النطاق المثالي لمشروعك", "Domains section title"],
  ["domains.section_subtitle", "domains", "Instant search across .com, .jo, .net, .org, .ai, and .io with free DNS setup and SSL guidance.", "بحث فوري عبر نطاقات .com و .jo و .net و .org و .ai و .io مع إعداد DNS مجاني.", "Domains section subtitle"],
  ["domains.placeholder", "domains", "Enter your ideal domain (e.g. mybrand.com or mycompany.jo)", "أدخل اسم النطاق المطلوب (مثال: mybrand.com أو mycompany.jo)", "Domain search input placeholder"],
  ["domains.search_btn", "domains", "Check Availability", "تحقق من التوفر", "Domain search button"],

  // Portfolio / Sample Websites
  ["portfolio.section_badge", "portfolio", "Signature Work • Interactive Demos", "أعمالنا المختارة • عروض تفاعلية", "Portfolio section badge"],
  ["portfolio.section_title", "portfolio", "Crafted Digital Experiences", "تجارب رقمية ومشاريع نفخر بإطلاقها", "Portfolio section title"],
  ["portfolio.section_subtitle", "portfolio", "Explore live interactive prototypes across e-commerce, mobile apps, real estate, healthcare, and SaaS — engineered for speed, SEO, and lasting impression.", "استعرض نماذج تفاعلية حيّة للمتاجر الإلكترونية وتطبيقات الجوال والعقارات والعيادات والأنظمة السحابية — مصممة للأداء العالي وتصدر نتائج البحث.", "Portfolio section subtitle"],
  ["portfolio.preview_btn", "portfolio", "Live Website", "معاينة الموقع", "Portfolio card preview button"],
  ["portfolio.request_similar", "portfolio", "Request Similar Website", "اطلب موقعاً مشابهاً", "Request similar CTA"],
  [
    "disclaimer.portfolio",
    "legal",
    "Showcase Disclaimer: All sample websites, imagery, brand names, prices, and metrics displayed are illustrative concept demos for marketing showcase purposes only and do not imply endorsement by or affiliation with any third party.",
    "إخلاء مسؤولية: جميع المواقع النموذجية والصور والعلامات التجارية والأسعار والأرقام المعروضة هي نماذج توضيحية لأغراض العرض التسويقي فقط، ولا تمثل أي جهة تجارية خارجية أو ارتباطاً رسمياً بها.",
    "Legal disclaimer shown below sample websites and inside live demos",
  ],
  [
    "disclaimer.footer",
    "legal",
    "Legal Disclaimer: All services, estimated delivery timelines, prices, domain availability results, and AI Assistant responses shown on this website are provided for general informational purposes only and do not constitute a legally binding contract until confirmed in a written agreement. Third-party payment trademarks (PayPal, Visa, Mastercard, CliQ, eFAWATEERcom) belong to their respective owners. Stock imagery and demo sites are for illustrative showcase only.",
    "إخلاء مسؤولية قانوني: جميع الخدمات والأسعار وفترات التسليم التقديرية ونتائج فحص النطاقات وإجابات المساعد الذكي المعروضة في هذا الموقع هي لأغراض معلوماتية عامة فقط ولا تشكل التزاماً تعاقدياً ملزماً إلا بعد التأكيد الكتابي الرسمي. جميع العلامات التجارية لبوابات الدفع (PayPal و Visa و Mastercard و CliQ و eFAWATEERcom) مملوكة لأصحابها، والمواقع النموذجية والصور لأغراض العرض التوضيحي فقط.",
    "General legal disclaimer shown in the site footer",
  ],

  // Payments Banner
  ["payments.section_title", "checkout", "Flexible Local & International Payments", "خيارات دفع محلية وعالمية مرنة", "Payments trust banner title"],
  ["payments.section_subtitle", "checkout", "Pay securely with PayPal, Visa / Mastercard, CliQ, Bank Transfer, or eFAWATEERcom — with transparent order tracking.", "ادفع بأمان عبر PayPal أو بطاقات Visa / Mastercard أو CliQ أو التحويل البنكي أو eFAWATEERcom مع تتبع كامل للطلب.", "Payments trust banner subtitle"],

  // Checkout / Order
  ["checkout.title", "checkout", "Order Your Service & Complete Payment", "اطلب خدمتك وأكمل الدفع", "Order page title"],
  ["checkout.subtitle", "checkout", "Select a package, enter your details, and choose your preferred payment method. We confirm every order rapidly via email and WhatsApp.", "اختر الباقة وأدخل بياناتك وحدد طريقة الدفع المناسبة. نؤكد كل طلب بسرعة عبر البريد الإلكتروني وواتساب.", "Order page subtitle"],
  ["checkout.submit_btn", "checkout", "Confirm Order & Submit", "تأكيد وإرسال الطلب", "Order submit button"],

  // Contact
  ["contact.title", "contact", "Let's Build Something Remarkable Together", "لنبني معاً مشروعك الرقمي القادم", "Contact page heading"],
  ["contact.subtitle", "contact", "Have a custom website, mobile app, or domain question? Send us a message or chat instantly with our AI Assistant.", "هل لديك فكرة موقع أو تطبيق مخصص أو استفسار عن النطاقات؟ أرسل لنا رسالة أو تحدث فوراً مع المساعد الذكي.", "Contact page subtitle"],
  ["contact.send_btn", "contact", "Send Message", "إرسال الرسالة", "Contact form submit button"],

  // Footer
  ["footer.about", "footer", "We design and engineer high-SEO bilingual websites, mobile applications, and domain solutions for ambitious businesses across Jordan, MENA, and worldwide.", "نصمم ونبرمج مواقع ثنائية اللغة متصدرة لمحركات البحث، وتطبيقات الجوال، وحلول النطاقات للشركات الطموحة في الأردن والشرق الأوسط والعالم.", "Footer description"],
  ["footer.rights", "footer", "All rights reserved.", "جميع الحقوق محفوظة.", "Copyright suffix"],
  ["whatsapp.tooltip", "common", "Chat with us on WhatsApp", "تحدث معنا عبر واتساب", "Floating WhatsApp button label"],
];

const DEFAULT_SERVICES = [
  {
    slug: "business-starter-website",
    category: "website",
    title_en: "Business Starter Website",
    title_ar: "موقع أعمال احترافي (الباقة الأساسية)",
    short_desc_en: "High-SEO bilingual corporate website designed to rank on Google and turn visitors into leads.",
    short_desc_ar: "موقع شركات ثنائي اللغة متصدر لمحركات البحث لتحويل الزوار إلى عملاء.",
    full_desc_en: "Ideal for companies, agencies, clinics, and professionals who need a fast, mobile-first bilingual website with technical SEO, schema markup, WhatsApp lead capture, and an easy content editor.",
    full_desc_ar: "مثالي للشركات والعيادات والمكاتب المهنية التي تحتاج موقعاً سريعاً ومتوافقاً مع الجوال باللغتين العربية والإنجليزية مع تهيئة SEO كاملة وربط مباشر بواتساب.",
    features_en: [
      "Bilingual English & Arabic (Full RTL)",
      "Technical SEO, Sitemap, Open Graph & JSON-LD",
      "Up to 6 Custom Responsive Pages",
      "Contact Form & Direct WhatsApp Chat",
      "SSL Security & Speed Optimization (95+ Score)",
      "1 Month Post-Launch Support",
    ],
    features_ar: [
      "ثنائي اللغة عربي وإنجليزي (دعم كامل لـ RTL)",
      "تهيئة SEO تقنية، خريطة موقع وبيانات منظمة",
      "حتى 6 صفحات متجاوبة بتصميم مخصص",
      "نموذج تواصل وربط مباشر بمحادثة واتساب",
      "شهادة أمان SSL وتحسين سرعة الأداء (+95)",
      "دعم فني مجاني لمدة شهر بعد الإطلاق",
    ],
    price_usd: 490,
    price_jod: 350,
    billing_cycle: "one_time",
    delivery_days: 7,
    badge_en: "Most Popular",
    badge_ar: "الأكثر طلباً",
    is_featured: 1,
    sort_order: 1,
    seo_title_en: "Business Starter Website Package — High-SEO Bilingual Design",
    seo_title_ar: "باقة موقع الأعمال الاحترافي — تصميم ثنائي اللغة متوافق مع SEO",
    seo_desc_en: "Launch a fast bilingual business website optimized for Google search in 7 days.",
    seo_desc_ar: "أطلق موقع شركتك ثنائي اللغة والمتوافق مع محركات البحث خلال 7 أيام.",
  },
  {
    slug: "ecommerce-storefront-pro",
    category: "website",
    title_en: "E-Commerce Storefront Pro",
    title_ar: "متجر إلكتروني متكامل (احترافي)",
    short_desc_en: "Full online store with product catalog, multi-payment checkout, order management, and SEO.",
    short_desc_ar: "متجر إلكتروني كامل مع إدارة المنتجات، بوابات الدفع، وتتبع الطلبات وتهيئة SEO.",
    full_desc_en: "Sell physical or digital products 24/7 with an ultra-fast bilingual store supporting Visa/Mastercard, PayPal, CliQ, Cash on Delivery, inventory management, coupons, and automated SEO product pages.",
    full_desc_ar: "بع منتجاتك على مدار الساعة عبر متجر سريع ثنائي اللغة يدعم Visa و PayPal و CliQ والدفع عند الاستلام مع إدارة المخزون والكوبونات وتحسين صفحات المنتجات لمحركات البحث.",
    features_en: [
      "Unlimited Products & Categories",
      "PayPal, Visa/Card, CliQ & eFAWATEERcom Ready",
      "Admin Dashboard for Orders, Inventory & Payments",
      "Product Rich Snippets & High-SEO Architecture",
      "WhatsApp Order Notifications & Customer Support",
      "3 Months Priority Support & Training",
    ],
    features_ar: [
      "عدد غير محدود من المنتجات والتصنيفات",
      "جاهز لـ PayPal و Visa و CliQ و eFAWATEERcom",
      "لوحة تحكم لإدارة الطلبات والمخزون والمدفوعات",
      "بيانات غنية للمنتجات وتهيئة متقدمة لمحركات البحث",
      "إشعارات الطلبات ودعم العملاء عبر واتساب",
      "3 أشهر دعم أولوية وتدريب على لوحة التحكم",
    ],
    price_usd: 1190,
    price_jod: 845,
    billing_cycle: "one_time",
    delivery_days: 14,
    badge_en: "Best for Sales",
    badge_ar: "الأفضل للمبيعات",
    is_featured: 1,
    sort_order: 2,
    seo_title_en: "E-Commerce Website Development — Bilingual Online Store",
    seo_title_ar: "تصميم متجر إلكتروني احترافي ثنائي اللغة",
    seo_desc_en: "Custom high-SEO e-commerce website with local and international payment methods.",
    seo_desc_ar: "متجر إلكتروني متكامل يدعم الدفع المحلي والعالمي ومتصدر لمحركات البحث.",
  },
  {
    slug: "custom-saas-enterprise-web",
    category: "website",
    title_en: "Custom Web Platform / SaaS",
    title_ar: "منصة ويب مخصصة / نظام SaaS",
    short_desc_en: "Tailored web application with custom workflows, multi-role admin, APIs, and analytics.",
    short_desc_ar: "تطبيق ويب مخصص بالكامل بصلاحيات متعددة، لوحات بيانات، وتكامل مع الأنظمة.",
    full_desc_en: "Built for startups and enterprises needing custom portals, booking engines, marketplaces, or SaaS products with scalable cloud architecture and enterprise security.",
    full_desc_ar: "مصمم للشركات الناشئة والمؤسسات التي تحتاج منصات حجز أو أسواق إلكترونية أو أنظمة SaaS قابلة للتوسع بأعلى معايير الأمان.",
    features_en: [
      "Custom Architecture & Database Design",
      "Role-Based Admin & Client Portals",
      "REST / Webhook Integrations & Payment Gateways",
      "Real-Time Dashboards & Automated Reporting",
      "Automated CI/CD & Cloud Deployment",
      "6 Months Maintenance SLA Option",
    ],
    features_ar: [
      "تصميم معمارية وقواعد بيانات مخصصة",
      "بوابات إدارة وعملاء بصلاحيات متعددة",
      "تكامل API وبوابات الدفع الإلكتروني",
      "لوحات تقارير وإحصائيات فورية",
      "نشر سحابي مؤتمت CI/CD",
      "خيار اتفاقية صيانة ودعم لمدة 6 أشهر",
    ],
    price_usd: 2490,
    price_jod: 1765,
    billing_cycle: "one_time",
    delivery_days: 28,
    badge_en: "Enterprise",
    badge_ar: "للمؤسسات",
    is_featured: 0,
    sort_order: 3,
    seo_title_en: "Custom Web Application & SaaS Development",
    seo_title_ar: "تطوير منصات الويب المخصصة وأنظمة SaaS",
    seo_desc_en: "Scalable bespoke web platforms, portals, and SaaS systems.",
    seo_desc_ar: "تطوير منصات ويب مخصصة قابلة للتوسع مع لوحات تحكم متقدمة.",
  },
  {
    slug: "cross-platform-mobile-app",
    category: "mobile_app",
    title_en: "iOS & Android Business App",
    title_ar: "تطبيق أعمال لنظامي iOS و Android",
    short_desc_en: "Single codebase native-performance mobile app published to Apple App Store & Google Play.",
    short_desc_ar: "تطبيق جوال عالي الأداء يُنشر على متجر آبل وجوجل بلاي بتجربة مستخدم سلسة.",
    full_desc_en: "Reach customers directly on their smartphones with push notifications, bilingual RTL/LTR UI, user accounts, booking/ordering, and an admin web panel to manage content in real time.",
    full_desc_ar: "تواصل مع عملائك مباشرة عبر هواتفهم مع الإشعارات الفورية، واجهة عربية وإنجليزية، حسابات المستخدمين، ولوحة تحكم لإدارة التطبيق مباشرة.",
    features_en: [
      "iOS & Android Apps from One Codebase",
      "Full Arabic (RTL) & English Support",
      "Push Notifications & Deep Linking",
      "Admin Web Panel & Cloud Backend",
      "App Store & Google Play Submission Assistance",
      "Analytics & Crash Monitoring Included",
    ],
    features_ar: [
      "تطبيق يعمل على iOS و Android بكفاءة عالية",
      "دعم كامل للغتين العربية (RTL) والإنجليزية",
      "إشعارات فورية Push Notifications",
      "لوحة تحكم ويب وخادم سحابي متكامل",
      "المساعدة الكاملة في النشر على App Store و Google Play",
      "تتبع الأداء وتحليلات الاستخدام",
    ],
    price_usd: 1990,
    price_jod: 1410,
    billing_cycle: "one_time",
    delivery_days: 25,
    badge_en: "iOS + Android",
    badge_ar: "iOS و Android",
    is_featured: 1,
    sort_order: 4,
    seo_title_en: "iOS & Android Mobile App Development — Bilingual Apps",
    seo_title_ar: "برمجة تطبيقات الجوال لنظامي iOS و Android",
    seo_desc_en: "Launch your custom iOS and Android mobile app with push notifications and admin panel.",
    seo_desc_ar: "أطلق تطبيقك الاحترافي على App Store و Google Play مع لوحة تحكم متكاملة.",
  },
  {
    slug: "ecommerce-delivery-mobile-app",
    category: "mobile_app",
    title_en: "E-Commerce & Delivery Mobile App",
    title_ar: "تطبيق متجر إلكتروني وتوصيل طلبات",
    short_desc_en: "Complete shopping & on-demand delivery app with live order tracking and in-app payments.",
    short_desc_ar: "تطبيق تسوق وتوصيل متكامل مع تتبع مباشر للطلبات ودفع داخل التطبيق.",
    full_desc_en: "Designed for retail brands, restaurants, pharmacies, and supermarkets. Includes customer app, live order status updates, promo codes, wallet/card/CliQ payments, and merchant dashboard.",
    full_desc_ar: "مصمم للمتاجر والمطاعم والصيدليات والسوبرماركت. يشمل تطبيق العميل، تتبع حالة الطلب، أكواد الخصم، الدفع الإلكتروني، ولوحة التاجر.",
    features_en: [
      "Customer App (iOS & Android) + Admin Portal",
      "Cart, Promo Codes & Loyalty Points",
      "Live Order Tracking & Push Alerts",
      "Visa, PayPal, CliQ & Cash on Delivery",
      "Syncs with Website Storefront",
      "3 Months Dedicated Support",
    ],
    features_ar: [
      "تطبيق العميل (iOS و Android) + لوحة الإدارة",
      "سلة مشتريات، كوبونات خصم ونقاط ولاء",
      "تتبع مباشر لحالة الطلب وتنبيهات فورية",
      "Visa و PayPal و CliQ والدفع عند الاستلام",
      "مزامنة كاملة مع المتجر الإلكتروني على الويب",
      "دعم فني مخصص لمدة 3 أشهر",
    ],
    price_usd: 2890,
    price_jod: 2050,
    billing_cycle: "one_time",
    delivery_days: 35,
    badge_en: "Full Commerce",
    badge_ar: "تجارة متكاملة",
    is_featured: 0,
    sort_order: 5,
    seo_title_en: "E-Commerce & Delivery Mobile App Development",
    seo_title_ar: "تطوير تطبيق متجر إلكتروني وتوصيل",
    seo_desc_en: "Build a mobile shopping and delivery app for iOS and Android with full admin control.",
    seo_desc_ar: "أنشئ تطبيق تسوق وتوصيل لمتجرك أو مطعمك مع لوحة تحكم شاملة.",
  },
  {
    slug: "domain-com-registration",
    category: "domain",
    title_en: ".COM Domain Registration",
    title_ar: "حجز وتسجيل نطاق .COM",
    short_desc_en: "The world's most trusted domain extension with DNS management and WHOIS privacy.",
    short_desc_ar: "الامتداد العالمي الأكثر ثقة مع إدارة DNS وحماية الخصوصية.",
    full_desc_en: "Register your global .com brand identity for 1 year with full ownership, DNS configuration for your website or email, and seamless renewal reminders.",
    full_desc_ar: "سجل نطاقك العالمي .com لمدة سنة كاملة بملكية كاملة وإعداد DNS لموقعك وبريدك الرسمي مع تنبيهات التجديد.",
    features_en: [
      "1-Year .COM Registration & Full Ownership",
      "Free DNS Setup & Website Pointing",
      "WHOIS Privacy Protection",
      "Business Email DNS Records (SPF/DKIM)",
    ],
    features_ar: [
      "تسجيل نطاق .COM لمدة سنة بملكية كاملة",
      "إعداد DNS مجاني وربط مباشر بالموقع",
      "حماية خصوصية بيانات المالك WHOIS",
      "إعداد سجلات البريد الرسمي (SPF/DKIM)",
    ],
    price_usd: 18,
    price_jod: 13,
    billing_cycle: "yearly",
    delivery_days: 1,
    badge_en: "Global Standard",
    badge_ar: "الأكثر انتشاراً",
    is_featured: 1,
    sort_order: 6,
    seo_title_en: "Buy .COM Domain Name — Instant Registration & DNS Setup",
    seo_title_ar: "شراء وحجز نطاق .COM مع إعداد DNS مجاني",
    seo_desc_en: "Register your .com domain quickly with full DNS setup and local payment options.",
    seo_desc_ar: "احجز نطاقك .com بسرعة مع إعداد كامل وخيارات دفع محلية وعالمية.",
  },
  {
    slug: "domain-jo-registration",
    category: "domain",
    title_en: ".JO / .COM.JO Jordan Domain",
    title_ar: "حجز نطاق أردني .JO / .COM.JO",
    short_desc_en: "Boost local trust and Jordan Google rankings with an official .jo or .com.jo domain.",
    short_desc_ar: "عزز ثقة عملائك وتصدر نتائج البحث في الأردن بنطاق رسمي .jo أو .com.jo.",
    full_desc_en: "We handle the complete registration and paperwork coordination for .jo and .com.jo domains, plus DNS configuration and SSL readiness.",
    full_desc_ar: "نتولى إجراءات التسجيل الكاملة لنطاقات .jo و .com.jo مع إعداد DNS وتجهيز الموقع للعمل بأعلى سرعة.",
    features_en: [
      "Official .JO or .COM.JO Registration (1 Year)",
      "Local SEO Boost in Jordan Search Results",
      "Assisted Documentation & Approval Handling",
      "Full DNS & Business Email Configuration",
    ],
    features_ar: [
      "تسجيل رسمي لنطاق .JO أو .COM.JO لمدة سنة",
      "تعزيز ترتيب SEO المحلي في نتائج بحث الأردن",
      "مساعدة كاملة في إجراءات الموافقة والتسجيل",
      "إعداد DNS والبريد الإلكتروني الرسمي",
    ],
    price_usd: 85,
    price_jod: 60,
    billing_cycle: "yearly",
    delivery_days: 2,
    badge_en: "Local SEO Boost",
    badge_ar: "قوة SEO محلية",
    is_featured: 1,
    sort_order: 7,
    seo_title_en: "Register .JO & .COM.JO Jordan Domain Names",
    seo_title_ar: "حجز وتسجيل نطاقات الأردن .JO و .COM.JO",
    seo_desc_en: "Official .jo and .com.jo domain registration with fast local support.",
    seo_desc_ar: "سجل نطاقك الأردني .jo أو .com.jo بسهولة ودعم محلي سريع.",
  },
  {
    slug: "domain-tech-ai-io-bundle",
    category: "domain",
    title_en: ".AI / .IO Startup Domain + Email Setup",
    title_ar: "نطاق شركات تقنية .AI / .IO + إعداد البريد",
    short_desc_en: "Premium tech domain extension with branded business email & Cloudflare DNS security.",
    short_desc_ar: "نطاق تقني مميز مع إعداد البريد الرسمي وحماية Cloudflare DNS.",
    full_desc_en: "Stand out in AI, SaaS, and tech markets with a memorable .io or .ai domain configured with Cloudflare CDN/DNS, SSL, and custom corporate email routing.",
    full_desc_ar: "تميز في قطاع التقنية والذكاء الاصطناعي بنطاق .io أو .ai مع إعداد Cloudflare وحماية SSL وربط البريد الرسمي.",
    features_en: [
      "1-Year .IO or .AI Domain Registration",
      "Cloudflare DNS & DDoS Protection Setup",
      "Branded Business Email Setup Assistance",
      "Free SSL Certificate Configuration",
    ],
    features_ar: [
      "تسجيل نطاق .IO أو .AI لمدة سنة",
      "إعداد Cloudflare DNS والحماية من الهجمات",
      "المساعدة في إعداد البريد الرسمي للشركة",
      "تهيئة شهادة الأمان SSL مجاناً",
    ],
    price_usd: 95,
    price_jod: 68,
    billing_cycle: "yearly",
    delivery_days: 1,
    badge_en: "For Startups",
    badge_ar: "للشركات الناشئة",
    is_featured: 0,
    sort_order: 8,
    seo_title_en: "Buy .AI & .IO Startup Domains with DNS & Email Setup",
    seo_title_ar: "شراء نطاقات .AI و .IO مع إعداد البريد والحماية",
    seo_desc_en: "Register .ai or .io domains with Cloudflare DNS and business email configuration.",
    seo_desc_ar: "احجز نطاقك التقني .ai أو .io مع إعداد كامل للبريد والحماية.",
  },
];

const DEFAULT_PORTFOLIO = [
  {
    slug: "royal-heights-real-estate",
    title_en: "Royal Heights Real Estate Portal",
    title_ar: "بوابة رويال هايتس العقارية",
    category: "website",
    client_industry_en: "Real Estate & Property",
    client_industry_ar: "العقارات والتطوير العقاري",
    summary_en: "Bilingual luxury property portal with interactive map search, mortgage calculator, and instant WhatsApp agent inquiry.",
    summary_ar: "بوابة عقارات فاخرة ثنائية اللغة مع بحث تفاعلي وحاسبة تمويل وتواصل فوري عبر واتساب.",
    highlights_en: ["99/100 SEO Score", "3.4x More Property Leads", "Arabic RTL & English"],
    highlights_ar: ["تقييم SEO 99/100", "زيادة الاستفسارات 3.4 ضعف", "عربي وإنجليزي كامل"],
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Schema"],
    demo_url: "",
    preview_theme: {
      primary: "#0f172a",
      secondary: "#1e293b",
      accent: "#d97706",
      heroTitleEn: "Find Your Signature Residence in Amman",
      heroTitleAr: "اكتشف منزلك الفاخر في أرقى أحياء عمّان",
      heroSubtitleEn: "Verified villas, penthouses, and commercial towers with virtual tours.",
      heroSubtitleAr: "فلل وشقق فاخرة وأبراج تجارية موثقة مع جولات افتراضية.",
      stats: [
        { labelEn: "Active Listings", labelAr: "عقار متاح", value: "420+" },
        { labelEn: "Avg. Page Speed", labelAr: "سرعة التحميل", value: "0.7s" },
        { labelEn: "Monthly Visitors", labelAr: "زائر شهرياً", value: "28K" },
      ],
      sections: ["Featured Villas", "Interactive Map Filter", "Mortgage Estimator", "WhatsApp Agent Desk"],
    },
    is_featured: 1,
    sort_order: 1,
  },
  {
    slug: "velvet-boutique-ecommerce",
    title_en: "Velvet & Loom Online Boutique",
    title_ar: "متجر فيلفيت آند لوم الإلكتروني",
    category: "ecommerce",
    client_industry_en: "Fashion & Retail E-Commerce",
    client_industry_ar: "التجارة الإلكترونية والأزياء",
    summary_en: "High-converting bilingual fashion store supporting Visa, PayPal, CliQ, and same-day delivery tracking.",
    summary_ar: "متجر أزياء ثنائي اللغة عالي التحويل يدعم Visa و PayPal و CliQ وتتبع التوصيل.",
    highlights_en: ["Multi-Currency (JOD & USD)", "One-Page Checkout", "+64% Conversion Lift"],
    highlights_ar: ["تعدد العملات (دينار ودولار)", "دفع بصفحة واحدة", "زيادة التحويل 64%"],
    tech_stack: ["Next.js", "Stripe/PayPal", "CliQ", "Redis"],
    demo_url: "",
    preview_theme: {
      primary: "#3b0764",
      secondary: "#581c87",
      accent: "#ec4899",
      heroTitleEn: "Autumn Collection — Crafted for Everyday Elegance",
      heroTitleAr: "تشكيلة الخريف — أناقة عصرية بتفاصيل فاخرة",
      heroSubtitleEn: "Express delivery across Jordan & GCC with effortless returns.",
      heroSubtitleAr: "توصيل سريع داخل الأردن والخليج مع استبدال مرن.",
      stats: [
        { labelEn: "Products", labelAr: "منتج", value: "1,200+" },
        { labelEn: "Checkout Time", labelAr: "زمن الدفع", value: "35s" },
        { labelEn: "Repeat Buyers", labelAr: "عملاء دائمون", value: "58%" },
      ],
      sections: ["New Arrivals Grid", "Size & Color Selector", "Smart Cart Drawer", "Multi-Payment Checkout"],
    },
    is_featured: 1,
    sort_order: 2,
  },
  {
    slug: "saffron-kitchen-ordering-app",
    title_en: "Saffron Kitchen Ordering App & Web",
    title_ar: "تطبيق وموقع مطعم سافرون كيتشن",
    category: "mobile_app",
    client_industry_en: "Restaurants & Food Delivery",
    client_industry_ar: "المطاعم وتوصيل الطعام",
    summary_en: "Branded iOS/Android ordering app and SEO web menu with live kitchen status, loyalty points, and zero commission fees.",
    summary_ar: "تطبيق طلبات للمطاعم على iOS و Android مع قائمة ويب متصدرة لجوجل ونقاط ولاء بدون عمولات وسطاء.",
    highlights_en: ["Zero Aggregator Fees", "Live Driver Tracking", "iOS & Android + Web"],
    highlights_ar: ["بدون عمولات تطبيقات التوصيل", "تتبع مباشر للسائق", "iOS و Android وويب"],
    tech_stack: ["React Native", "Next.js", "Push Notifications", "Maps API"],
    demo_url: "",
    preview_theme: {
      primary: "#7c2d12",
      secondary: "#9a3412",
      accent: "#f59e0b",
      heroTitleEn: "Fresh Levant Flavors Delivered Hot in 30 Minutes",
      heroTitleAr: "أشهى المأكولات الشرقية تصلك ساخنة خلال 30 دقيقة",
      heroSubtitleEn: "Order directly via app or web and earn loyalty rewards on every meal.",
      heroSubtitleAr: "اطلب مباشرة من التطبيق أو الموقع واجمع نقاط مكافآت مع كل طلب.",
      stats: [
        { labelEn: "Daily Orders", labelAr: "طلب يومياً", value: "350+" },
        { labelEn: "App Rating", labelAr: "تقييم التطبيق", value: "4.9★" },
        { labelEn: "Saved Fees", labelAr: "توفير العمولات", value: "22%" },
      ],
      sections: ["Interactive Visual Menu", "Meal Customizer", "Live Order Tracker", "Loyalty Wallet"],
    },
    is_featured: 1,
    sort_order: 3,
  },
  {
    slug: "al-shifa-medical-clinic",
    title_en: "Al-Shifa Specialty Clinics Platform",
    title_ar: "منصة عيادات الشفاء التخصصية",
    category: "website",
    client_industry_en: "Healthcare & Medical Clinics",
    client_industry_ar: "الرعاية الصحية والعيادات الطبية",
    summary_en: "SEO-first medical clinic website with doctor directories, online appointment booking, and WhatsApp reminders.",
    summary_ar: "موقع عيادات طبية متصدر لنتائج البحث مع دليل الأطباء وحجز المواعيد أونلاين وتذكير عبر واتساب.",
    highlights_en: ["Top #1 Local Google Rank", "Online Slot Booking", "WhatsApp Reminders"],
    highlights_ar: ["المركز الأول في بحث جوجل المحلي", "حجز مواعيد فوري", "تذكير تلقائي عبر واتساب"],
    tech_stack: ["Next.js", "Calendar Engine", "Structured Medical SEO"],
    demo_url: "",
    preview_theme: {
      primary: "#064e3b",
      secondary: "#065f46",
      accent: "#10b981",
      heroTitleEn: "Trusted Specialist Care — Book Your Visit in Seconds",
      heroTitleAr: "رعاية طبية تخصصية موثوقة — احجز موعدك في ثوانٍ",
      heroSubtitleEn: "24 board-certified doctors across dentistry, dermatology, and pediatrics.",
      heroSubtitleAr: "24 طبيباً اختصاصياً في طب الأسنان والجلدية والأطفال.",
      stats: [
        { labelEn: "Online Bookings", labelAr: "حجز إلكتروني", value: "1,800/mo" },
        { labelEn: "No-Show Drop", labelAr: "تقليل الغياب", value: "-41%" },
        { labelEn: "SEO Traffic", labelAr: "زيارات جوجل", value: "+210%" },
      ],
      sections: ["Doctor Profiles", "Instant Slot Picker", "Insurance Checker", "Patient Reviews"],
    },
    is_featured: 1,
    sort_order: 4,
  },
  {
    slug: "meridian-corporate-advisory",
    title_en: "Meridian Advisory & Legal Group",
    title_ar: "مجموعة ميريديان للاستشارات والأعمال",
    category: "website",
    client_industry_en: "Corporate & Consulting",
    client_industry_ar: "الشركات والاستشارات",
    summary_en: "Authoritative bilingual corporate website with insights blog, downloadable case studies, and executive lead capture.",
    summary_ar: "موقع مؤسسي ثنائي اللغة رفيع المستوى مع مدونة مقالات متخصصة ودراسات حالة وجذب عملاء الشركات.",
    highlights_en: ["Bilingual Insights CMS", "Enterprise Accessibility", "Fast Global CDN"],
    highlights_ar: ["مدونة ثنائية اللغة للـ SEO", "تصميم مؤسسي فاخر", "أداء عالمي فائق"],
    tech_stack: ["Next.js", "MDX CMS", "Tailwind CSS"],
    demo_url: "",
    preview_theme: {
      primary: "#1e3a5f",
      secondary: "#1e40af",
      accent: "#38bdf8",
      heroTitleEn: "Strategic Financial & Legal Advisory Across MENA",
      heroTitleAr: "استشارات مالية وقانونية استراتيجية في الشرق الأوسط",
      heroSubtitleEn: "Guiding enterprises through expansion, M&A, and regulatory compliance.",
      heroSubtitleAr: "نرافق الشركات الكبرى في التوسع والاندماج والامتثال التنظيمي.",
      stats: [
        { labelEn: "Enterprise Clients", labelAr: "شركة كبرى", value: "140+" },
        { labelEn: "SEO Articles", labelAr: "مقال متخصص", value: "90+" },
        { labelEn: "Core Web Vitals", labelAr: "مؤشرات الأداء", value: "100%" },
      ],
      sections: ["Practice Areas", "Leadership Team", "Case Studies", "Consultation Booking"],
    },
    is_featured: 0,
    sort_order: 5,
  },
  {
    slug: "ledgerpulse-fintech-saas",
    title_en: "LedgerPulse Cloud Invoicing SaaS",
    title_ar: "منصة ليدجر بالس للفوترة السحابية",
    category: "saas",
    client_industry_en: "FinTech & SaaS",
    client_industry_ar: "التقنية المالية والأنظمة السحابية",
    summary_en: "Multi-tenant invoicing & payment tracking SaaS supporting eFAWATEERcom, CliQ, and automated tax reporting.",
    summary_ar: "نظام فوترة سحابي متعدد الشركات يدعم eFAWATEERcom و CliQ والتقارير الضريبية المؤتمتة.",
    highlights_en: ["eFAWATEERcom Ready", "Multi-Tenant SaaS", "Live Revenue Analytics"],
    highlights_ar: ["جاهز لـ eFAWATEERcom", "نظام متعدد الشركات", "تحليلات إيرادات فورية"],
    tech_stack: ["Next.js", "PostgreSQL", "Stripe", "REST API"],
    demo_url: "",
    preview_theme: {
      primary: "#111827",
      secondary: "#1f2937",
      accent: "#6366f1",
      heroTitleEn: "Automate Invoicing & Get Paid 3x Faster",
      heroTitleAr: "أتمتة الفواتير وتحصيل المدفوعات أسرع بـ 3 أضعاف",
      heroSubtitleEn: "Built for MENA SMEs with instant payment links and live cashflow dashboards.",
      heroSubtitleAr: "مصمم للشركات الصغيرة والمتوسطة مع روابط دفع فورية ولوحة تدفق نقدي.",
      stats: [
        { labelEn: "Active Businesses", labelAr: "شركة نشطة", value: "950+" },
        { labelEn: "Uptime SLA", labelAr: "نسبة التوفر", value: "99.98%" },
        { labelEn: "Invoices/Mo", labelAr: "فاتورة شهرياً", value: "45K+" },
      ],
      sections: ["Interactive Dashboard Preview", "Tiered Pricing", "API Documentation", "Live ROI Calculator"],
    },
    is_featured: 0,
    sort_order: 6,
  },
];

const DEFAULT_PAYMENT_METHODS = [
  {
    code: "paypal",
    name_en: "PayPal",
    name_ar: "باي بال (PayPal)",
    description_en: "Pay globally with your PayPal balance or linked card.",
    description_ar: "ادفع عالمياً عبر رصيد PayPal أو بطاقتك المرتبطة.",
    instructions_en:
      "Send payment via PayPal to our verified merchant account or use the PayPal payment link provided after confirmation, then enter your PayPal Transaction ID below (or leave blank to receive an invoice link).",
    instructions_ar:
      "أرسل المبلغ عبر PayPal إلى حسابنا المعتمد أو استخدم رابط الدفع الذي سيصلك بعد التأكيد، ثم أدخل رقم عملية PayPal أدناه (أو اتركه فارغاً لاستلام رابط فاتورة).",
    account_details: {
      paypal_email: "payments@digitalcraft.jo",
      paypal_me_link: "https://paypal.me/digitalcraftjo",
    },
    is_enabled: 1,
    sort_order: 1,
  },
  {
    code: "visa_card",
    name_en: "Visa / Credit Card",
    name_ar: "فيزا / بطاقة ائتمان (Visa / Mastercard)",
    description_en: "Secure Visa, Mastercard & debit card payment.",
    description_ar: "دفع آمن عبر بطاقات Visa و Mastercard وبطاقات الصراف.",
    instructions_en:
      "Submit your order to generate a secure Visa / Mastercard payment link (or enter an existing authorization reference). Supports 3D-Secure verification in USD and JOD.",
    instructions_ar:
      "أرسل طلبك لتوليد رابط دفع آمن ببطاقة Visa / Mastercard (أو أدخل رقم التفويض إن وجد). يدعم الحماية الثلاثية 3D-Secure بالدولار والدينار.",
    account_details: {
      accepted_cards: "Visa, Mastercard, Apple Pay",
      gateway_status: "Payment Link / Stripe Ready",
    },
    is_enabled: 1,
    sort_order: 2,
  },
  {
    code: "cliq",
    name_en: "CliQ (Instant Transfer)",
    name_ar: "كليك (CliQ - تحويل فوري)",
    description_en: "Instant zero-wait transfer via Jordan CliQ network.",
    description_ar: "تحويل فوري بدون انتظار عبر شبكة كليك الأردنية (CliQ).",
    instructions_en:
      "Open your mobile banking app, choose CliQ transfer to our Alias below, include your Name in the note, and paste the CliQ Reference Number.",
    instructions_ar:
      "افتح تطبيق البنك الخاص بك، اختر التحويل عبر CliQ إلى الاسم المستعار أدناه، أضف اسمك في الملاحظات، ثم أدخل الرقم المرجعي للعملية.",
    account_details: {
      cliq_alias: "DIGITALCRAFT",
      bank_name: "Arab Bank / Jordan",
      account_holder: "DigitalCraft Studio",
    },
    is_enabled: 1,
    sort_order: 3,
  },
  {
    code: "bank_transfer",
    name_en: "Bank Transfer (IBAN / SWIFT)",
    name_ar: "تحويل بنكي (IBAN / SWIFT)",
    description_en: "Direct local or international wire transfer.",
    description_ar: "تحويل بنكي مباشر محلي أو دولي.",
    instructions_en:
      "Transfer the order amount to the bank account below and enter the transfer reference number (or send the receipt via WhatsApp).",
    instructions_ar:
      "حوّل قيمة الطلب إلى الحساب البنكي أدناه وأدخل الرقم المرجعي للتحويل (أو أرسل صورة الإيصال عبر واتساب).",
    account_details: {
      bank_name: "Arab Bank — Amman, Jordan",
      account_name: "DigitalCraft Studio",
      iban: "JO94 ARAB 1000 0000 0000 0000 0000 00",
      swift: "ARABJOAX100",
    },
    is_enabled: 1,
    sort_order: 4,
  },
  {
    code: "efawateercom",
    name_en: "eFAWATEERcom",
    name_ar: "إي فواتيركم (eFAWATEERcom)",
    description_en: "Pay conveniently via Jordan's national eFAWATEERcom bill payment system.",
    description_ar: "ادفع بسهولة عبر نظام الدفع الوطني إي فواتيركم (eFAWATEERcom).",
    instructions_en:
      "Pay through your bank app or eFAWATEERcom app using our Biller Name & Payment Reference. Once paid, enter your eFAWATEERcom receipt number below.",
    instructions_ar:
      "ادفع عبر تطبيق بنكك أو تطبيق eFAWATEERcom باستخدام اسم المفوتر ورقم الفاتورة، ثم أدخل رقم إيصال eFAWATEERcom أدناه.",
    account_details: {
      biller_category: "Digital & IT Services",
      biller_name: "DigitalCraft Studio",
      biller_code: "DC-JO-2026",
    },
    is_enabled: 1,
    sort_order: 5,
  },
];

export function seedDatabase(db: Database.Database) {
  const userCount = (
    db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }
  ).c;
  if (userCount === 0) {
    const email = process.env.ADMIN_DEFAULT_EMAIL || "admin@digitalcraft.jo";
    const password = process.env.ADMIN_DEFAULT_PASSWORD || "Admin@2026!";
    const hash = bcrypt.hashSync(password, 10);
    db.prepare(
      "INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'admin')"
    ).run(email.toLowerCase(), "Admin", hash);
  }

  const insertSetting = db.prepare(
    "INSERT OR IGNORE INTO site_settings (key, value, group_name) VALUES (?, ?, ?)"
  );
  for (const [key, value, group] of DEFAULT_SETTINGS) {
    insertSetting.run(key, value, group);
  }

  const insertLabel = db.prepare(
    "INSERT OR IGNORE INTO labels (key, category, value_en, value_ar, description) VALUES (?, ?, ?, ?, ?)"
  );
  for (const [key, category, en, ar, desc] of DEFAULT_LABELS) {
    insertLabel.run(key, category, en, ar, desc);
  }

  const serviceCount = (
    db.prepare("SELECT COUNT(*) as c FROM services").get() as { c: number }
  ).c;
  if (serviceCount === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (
        slug, category, title_en, title_ar, short_desc_en, short_desc_ar,
        full_desc_en, full_desc_ar, features_en, features_ar,
        price_usd, price_jod, billing_cycle, delivery_days,
        badge_en, badge_ar, is_featured, is_active, sort_order,
        seo_title_en, seo_title_ar, seo_desc_en, seo_desc_ar
      ) VALUES (
        @slug, @category, @title_en, @title_ar, @short_desc_en, @short_desc_ar,
        @full_desc_en, @full_desc_ar, @features_en, @features_ar,
        @price_usd, @price_jod, @billing_cycle, @delivery_days,
        @badge_en, @badge_ar, @is_featured, 1, @sort_order,
        @seo_title_en, @seo_title_ar, @seo_desc_en, @seo_desc_ar
      )
    `);
    for (const s of DEFAULT_SERVICES) {
      insertService.run({
        ...s,
        features_en: JSON.stringify(s.features_en),
        features_ar: JSON.stringify(s.features_ar),
      });
    }
  }

  const portfolioCount = (
    db.prepare("SELECT COUNT(*) as c FROM portfolio_samples").get() as {
      c: number;
    }
  ).c;
  if (portfolioCount === 0) {
    const insertPortfolio = db.prepare(`
      INSERT INTO portfolio_samples (
        slug, title_en, title_ar, category, client_industry_en, client_industry_ar,
        summary_en, summary_ar, highlights_en, highlights_ar, tech_stack,
        demo_url, preview_theme, image_url, is_featured, is_active, sort_order
      ) VALUES (
        @slug, @title_en, @title_ar, @category, @client_industry_en, @client_industry_ar,
        @summary_en, @summary_ar, @highlights_en, @highlights_ar, @tech_stack,
        @demo_url, @preview_theme, '', @is_featured, 1, @sort_order
      )
    `);
    for (const p of DEFAULT_PORTFOLIO) {
      insertPortfolio.run({
        ...p,
        highlights_en: JSON.stringify(p.highlights_en),
        highlights_ar: JSON.stringify(p.highlights_ar),
        tech_stack: JSON.stringify(p.tech_stack),
        preview_theme: JSON.stringify(p.preview_theme),
      });
    }
  }

  const pmCount = (
    db.prepare("SELECT COUNT(*) as c FROM payment_methods").get() as {
      c: number;
    }
  ).c;
  if (pmCount === 0) {
    const insertPm = db.prepare(`
      INSERT INTO payment_methods (
        code, name_en, name_ar, description_en, description_ar,
        instructions_en, instructions_ar, account_details, is_enabled, sort_order
      ) VALUES (
        @code, @name_en, @name_ar, @description_en, @description_ar,
        @instructions_en, @instructions_ar, @account_details, @is_enabled, @sort_order
      )
    `);
    for (const pm of DEFAULT_PAYMENT_METHODS) {
      insertPm.run({
        ...pm,
        account_details: JSON.stringify(pm.account_details),
      });
    }
  }

  // Seed sample orders for admin payment-tracking demonstration if empty
  const orderCount = (
    db.prepare("SELECT COUNT(*) as c FROM orders").get() as { c: number }
  ).c;
  if (orderCount === 0) {
    const firstService = db
      .prepare("SELECT id, title_en FROM services WHERE slug = 'business-starter-website'")
      .get() as { id: number; title_en: string } | undefined;
    const ecomService = db
      .prepare("SELECT id, title_en FROM services WHERE slug = 'ecommerce-storefront-pro'")
      .get() as { id: number; title_en: string } | undefined;
    const domainService = db
      .prepare("SELECT id, title_en FROM services WHERE slug = 'domain-jo-registration'")
      .get() as { id: number; title_en: string } | undefined;

    const insertOrder = db.prepare(`
      INSERT INTO orders (
        order_number, service_id, service_title_snapshot, category, domain_name,
        customer_name, customer_email, customer_phone, customer_company, project_notes,
        locale, currency, amount, paid_amount, payment_method_code,
        payment_status, order_status, transaction_reference, admin_notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const r1 = insertOrder.run(
      "ORD-2026-1001",
      firstService?.id ?? null,
      firstService?.title_en ?? "Business Starter Website",
      "website",
      "amman-dental.jo",
      "Tariq Al-Masri",
      "tariq@ammandental.example",
      "+962791234567",
      "Amman Dental Center",
      "Need bilingual clinic website with appointment form.",
      "ar",
      "JOD",
      350,
      350,
      "cliq",
      "paid",
      "in_progress",
      "CLIQ-984321",
      "Confirmed via Arab Bank CliQ."
    );
    db.prepare(
      `INSERT INTO payment_transactions (order_id, amount, currency, payment_method_code, reference, status, notes, recorded_by)
       VALUES (?, ?, ?, ?, ?, 'confirmed', ?, 'admin')`
    ).run(r1.lastInsertRowid, 350, "JOD", "cliq", "CLIQ-984321", "Full payment received via CliQ");

    insertOrder.run(
      "ORD-2026-1002",
      ecomService?.id ?? null,
      ecomService?.title_en ?? "E-Commerce Storefront Pro",
      "website",
      "cedarhome.com",
      "Lina Haddad",
      "lina@cedarhome.example",
      "+962778899001",
      "Cedar Home Decor",
      "Online store for handmade home decor, Visa + eFAWATEERcom checkout.",
      "en",
      "USD",
      1190,
      600,
      "paypal",
      "partially_paid",
      "in_progress",
      "PP-7XY49281",
      "50% deposit received via PayPal."
    );

    insertOrder.run(
      "ORD-2026-1003",
      domainService?.id ?? null,
      domainService?.title_en ?? ".JO / .COM.JO Jordan Domain",
      "domain",
      "petra-tech.jo",
      "Omar Al-Khatib",
      "omar@petratech.example",
      "+962785544332",
      "Petra Tech LLC",
      "Register petra-tech.jo and configure Google Workspace DNS.",
      "ar",
      "JOD",
      60,
      0,
      "efawateercom",
      "awaiting_verification",
      "new",
      "EFAW-552190",
      "Client submitted eFAWATEERcom receipt; pending verification."
    );
  }

  const inquiryCount = (
    db.prepare("SELECT COUNT(*) as c FROM contact_inquiries").get() as {
      c: number;
    }
  ).c;
  if (inquiryCount === 0) {
    db.prepare(`
      INSERT INTO contact_inquiries (name, email, phone, service_interest, budget_range, message, locale, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      "Sara Mansour",
      "sara@horizon.example",
      "+962796655441",
      "Mobile App + Website",
      "$2,000 - $5,000",
      "We are launching a bilingual booking app for wellness centers in Amman and Dubai. Can we schedule a call?",
      "en",
      "new"
    );
  }
}
