import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const settings = getSiteSettings();
  const baseUrl = settings.seo_site_url.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/en", "/ar", "/en/", "/ar/"],
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
