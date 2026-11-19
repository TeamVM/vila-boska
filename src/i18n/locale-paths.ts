export const supportedLocales = ["sr", "en", "hu", "ru"] as const;

export type Locale = (typeof supportedLocales)[number];
export type LocalizedPage = "home" | "accommodation" | "gallery";

export const localePaths = {
  sr: { home: "/sr", accommodation: "/sr/smestaj", gallery: "/sr/galerija" },
  en: { home: "/en", accommodation: "/en/accommodation", gallery: "/en/gallery" },
  hu: { home: "/hu", accommodation: "/hu/szallas", gallery: "/hu/galeria" },
  ru: { home: "/ru", accommodation: "/ru/accommodation", gallery: "/ru/gallery" },
} as const;

export function isLocale(value: string): value is Locale {
  return supportedLocales.some((locale) => locale === value);
}

export function getLocalizedPath(locale: Locale, page: LocalizedPage) {
  return localePaths[locale][page];
}

export function getLanguageAlternates(page: LocalizedPage) {
  return {
    sr: getLocalizedPath("sr", page),
    en: getLocalizedPath("en", page),
    hu: getLocalizedPath("hu", page),
    ru: getLocalizedPath("ru", page),
  };
}

const pageSlugs = {
  accommodation: ["accommodation", "smestaj", "szallas"],
  gallery: ["gallery", "galerija", "galeria"],
} as const;

export const localizedRouteRedirects: {
  source: string;
  destination: string;
  permanent: true;
}[] = supportedLocales.flatMap((locale) =>
  (Object.keys(pageSlugs) as (keyof typeof pageSlugs)[]).flatMap((page) =>
    pageSlugs[page].flatMap((slug) => {
      const source = `/${locale}/${slug}`;
      const destination = getLocalizedPath(locale, page);
      return source === destination ? [] : [{ source, destination, permanent: true as const }];
    })
  )
);
