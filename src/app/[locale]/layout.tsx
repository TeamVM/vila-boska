import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { isLocale } from "@/i18n/locale-paths";
import { SITE_ORIGIN } from "@/data/site";
import { NewYearPromotionPopup } from "@/campaign/new-year/NewYearPromotionPopup";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "Vila Boska Palić",
  openGraph: { title: "Vila Boska Palić", type: "website" },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
          <NewYearPromotionPopup locale={locale as "sr" | "en" | "hu" | "ru"} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
