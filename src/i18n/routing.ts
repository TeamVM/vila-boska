import { defineRouting } from "next-intl/routing";
import { supportedLocales } from "@/i18n/locale-paths";

export const routing = defineRouting({
  locales: supportedLocales,
  defaultLocale: "sr",
  localePrefix: "always",
});
