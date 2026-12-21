import { notFound } from "next/navigation";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (rawLocale !== "en" && rawLocale !== "ar") {
    notFound();
  }
  const locale: Locale = rawLocale;
  const isAr = locale === "ar";

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      lang={locale}
      className={isAr ? "font-arabic" : "font-latin"}
    >
      {children}
    </div>
  );
}
