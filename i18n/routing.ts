import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pl", "uk", "ar", "he", "en"],
  defaultLocale: "pl",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

// The housewarming invitation was never written in English; `en` exists for
// the company pages (/capybara-labs, /jam-today/*) only.
export const housewarmingLocales: readonly Locale[] = ["pl", "uk", "ar", "he"];

// Locales written right-to-left. Used to set `dir` on <html>.
const rtlLocales: readonly string[] = ["ar", "he"];

export function getLocaleDir(locale: string): "rtl" | "ltr" {
  return rtlLocales.includes(locale) ? "rtl" : "ltr";
}
