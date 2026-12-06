import es from "../../messages/es.json";
import en from "../../messages/en.json";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";
export const localeStorageKey = "martpos.locale";
export const messages = { es, en };

export function isLocale(value: unknown): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getInitialLocale(): Locale {
  try {
    const stored = localStorage.getItem(localeStorageKey);
    return isLocale(stored) ? stored : defaultLocale;
  } catch {
    return defaultLocale;
  }
}
