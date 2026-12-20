# DigitalCraft Studio — Bilingual High-SEO Web, Mobile App & Domain Services Platform

A full-stack **Next.js (App Router + TypeScript + Tailwind CSS + SQLite)** bilingual (**English LTR & Arabic RTL**) marketplace for offering websites, mobile applications, and domain registrations, with a built-in **Admin CMS & Payment Tracking Dashboard**.

## Key Features

- **High-SEO Bilingual Architecture (`/en` & `/ar`)**:
  - Server-side rendered routes with dynamic `generateMetadata`, `canonical` URLs, `hreflang` alternates (`en`, `ar`, `x-default`), Open Graph, Twitter cards, JSON-LD (`Organization`, `WebSite`, `OfferCatalog`), dynamic `/sitemap.xml`, and `/robots.txt`.
  - Full Arabic RTL & English LTR typography (`Cairo` + `Plus Jakarta Sans`).
- **Services & Domain Storefront**:
  - Filterable catalog for **Websites**, **Mobile Applications**, and **Domains** with USD / JOD currency switcher.
  - Live **Domain Availability Checker** (`.com`, `.jo`, `.com.jo`, `.net`, `.org`, `.io`, `.ai`) linked directly to checkout.
- **Interactive Marketing Sample Websites (`/portfolio`)**:
  - Live browser-frame preview cards + interactive Desktop/Mobile preview modal with one-click "Request Similar Website".
- **Multi-Method Checkout & Payments**:
  - Supports **PayPal**, **Visa / Credit Card**, **CliQ**, **Bank Transfer (IBAN/SWIFT)**, and **eFAWATEERcom**, each configurable from the Admin panel.
- **Contact Us & WhatsApp Chat**:
  - Contact form stored in Admin Inquiries inbox + floating & contextual WhatsApp chat (`00962777766212` by default, editable anytime in Admin > Settings).
- **Admin Dashboard (`/admin`)**:
  - Protected session auth (change password inside Admin > Settings).
  - Manage **Orders & Payments** (status tracking, transaction log, partial/full payment recording).
  - Manage **Services**, **Bilingual Content & UI Labels (Live CMS)**, **Sample Websites**, **Payment Methods**, **Inquiries**, and **Site/SEO/WhatsApp Settings**.

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open:
- Public English site: `http://localhost:3000/en`
- Public Arabic site: `http://localhost:3000/ar`
- Admin dashboard: `http://localhost:3000/admin`
  - Default login (configurable via `.env.local`): `admin@digitalcraft.jo` / `Admin@2026!`

## Production Build

```bash
npm run build
npm run start
```
