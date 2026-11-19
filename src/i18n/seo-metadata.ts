import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getLanguageAlternates, getLocalizedPath, isLocale, type LocalizedPage } from "@/i18n/locale-paths";

export async function getLocalizedMetadata(
  params: Promise<{ locale: string }>,
  page: LocalizedPage
): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });
  const pageMetadata =
    page === "home"
      ? { title: t("title"), description: t("description") }
      : page === "accommodation"
        ? { title: t("accommodationTitle"), description: t("accommodationDescription") }
        : { title: t("galleryTitle"), description: t("galleryDescription") };
  const canonical = getLocalizedPath(locale, page);

  return {
    ...pageMetadata,
    alternates: {
      canonical,
      languages: getLanguageAlternates(page),
    },
    openGraph: {
      ...pageMetadata,
      type: "website",
      url: canonical,
    },
  };
}
