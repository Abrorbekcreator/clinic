/**
 * Locale plumbing. Uzbek is the default; Russian sits alongside it under /ru.
 * Adding a third language means adding it here plus a dictionary file.
 */

export const locales = ["uz", "ru"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "uz";

export const localeMeta: Record<
  Locale,
  { label: string; short: string; htmlLang: string }
> = {
  uz: { label: "O‘zbekcha", short: "UZ", htmlLang: "uz" },
  ru: { label: "Русский", short: "RU", htmlLang: "ru" },
};

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Prefix a path with its locale. The default locale still gets a prefix so
 *  every page has exactly one canonical URL. */
export const localePath = (locale: Locale, path = "") => `/${locale}${path}`;
