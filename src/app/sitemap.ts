import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/data/site";
import { getLanguageAlternates, getLocalizedPath } from "@/i18n/locale-paths";
import { routing } from "@/i18n/routing";

const absoluteLanguageAlternates = (page: "home" | "accommodation" | "gallery") => {
  const paths = getLanguageAlternates(page);
  return {
    sr: `${SITE_ORIGIN}${paths.sr}`,
    en: `${SITE_ORIGIN}${paths.en}`,
    hu: `${SITE_ORIGIN}${paths.hu}`,
    ru: `${SITE_ORIGIN}${paths.ru}`,
  };
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routing.locales.map((locale) => ({
      url: `${SITE_ORIGIN}${getLocalizedPath(locale, "home")}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: { languages: absoluteLanguageAlternates("home") },
    })),
    ...routing.locales.map((locale) => ({
      url: `${SITE_ORIGIN}${getLocalizedPath(locale, "accommodation")}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: { languages: absoluteLanguageAlternates("accommodation") },
    })),
    ...routing.locales.map((locale) => ({
      url: `${SITE_ORIGIN}${getLocalizedPath(locale, "gallery")}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: { languages: absoluteLanguageAlternates("gallery") },
    })),
  ];
}
