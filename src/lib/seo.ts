import type { Metadata } from "next";
import { getSiteSettings } from "./data";
import type { Locale } from "./types";

export function buildLocaleMetadata(
  locale: Locale,
  pathSuffix: string,
  overrides?: {
    titleEn?: string;
    titleAr?: string;
    descEn?: string;
    descAr?: string;
  }
): Metadata {
  const settings = getSiteSettings();
  const baseUrl = settings.seo_site_url.replace(/\/$/, "");
  const cleanSuffix = pathSuffix.startsWith("/") ? pathSuffix : `/${pathSuffix}`;
  const path = cleanSuffix === "/" ? "" : cleanSuffix;

  const title =
    locale === "ar"
      ? overrides?.titleAr || settings.seo_title_ar
      : overrides?.titleEn || settings.seo_title_en;

  const description =
    locale === "ar"
      ? overrides?.descAr || settings.seo_description_ar
      : overrides?.descEn || settings.seo_description_en;

  const keywords =
    locale === "ar" ? settings.seo_keywords_ar : settings.seo_keywords_en;

  const canonical = `${baseUrl}/${locale}${path}`;

  return {
    title,
    description,
    keywords: keywords
      .split(/[,،]/)
      .map((k) => k.trim())
      .filter(Boolean),
    alternates: {
      canonical,
      languages: {
        en: `${baseUrl}/en${path}`,
        ar: `${baseUrl}/ar${path}`,
        "x-default": `${baseUrl}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: locale === "ar" ? "ar_JO" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_JO"],
      type: "website",
      ...(settings.og_image_url ? { images: [{ url: settings.og_image_url }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
