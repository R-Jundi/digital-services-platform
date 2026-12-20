import type { MetadataRoute } from "next";
import { getServices, getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

const STATIC_PATHS = ["", "/services", "/domains", "/portfolio", "/order", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const settings = getSiteSettings();
  const baseUrl = settings.seo_site_url.replace(/\/$/, "");
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const p of STATIC_PATHS) {
    for (const locale of ["en", "ar"] as const) {
      entries.push({
        url: `${baseUrl}/${locale}${p}`,
        lastModified: now,
        changeFrequency: p === "" ? "daily" : "weekly",
        priority: p === "" ? 1.0 : p === "/services" || p === "/domains" ? 0.9 : 0.8,
        alternates: {
          languages: {
            en: `${baseUrl}/en${p}`,
            ar: `${baseUrl}/ar${p}`,
          },
        },
      });
    }
  }

  const services = getServices({ activeOnly: true });
  for (const s of services) {
    for (const locale of ["en", "ar"] as const) {
      entries.push({
        url: `${baseUrl}/${locale}/order?service=${encodeURIComponent(s.slug)}`,
        lastModified: new Date(s.updated_at || now),
        changeFrequency: "weekly",
        priority: 0.75,
        alternates: {
          languages: {
            en: `${baseUrl}/en/order?service=${encodeURIComponent(s.slug)}`,
            ar: `${baseUrl}/ar/order?service=${encodeURIComponent(s.slug)}`,
          },
        },
      });
    }
  }

  return entries;
}
