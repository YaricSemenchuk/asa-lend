import { defineRouting } from "next-intl/routing";

/** Every language there is copy for, see src/content. */
export const LANGUAGES = ["en", "ru", "uk"] as const;

export type Locale = (typeof LANGUAGES)[number];

/**
 * The languages that are live. Russian and Ukrainian are hidden for now: they
 * get no page, no hreflang and no switcher, and their old addresses lead to
 * English (see middleware.ts). Add one here to bring all of that back.
 */
const LIVE: Locale[] = ["en"];

export const routing = defineRouting({
  locales: LIVE,
  defaultLocale: "en",
  // English sits at the root, as it always has on www.promobile.app
  localePrefix: "as-needed",
  // hreflang is in the metadata; the header would name the host behind the proxy
  alternateLinks: false,
});

/** The public path of a page in a language: `/` and `/book-a-demo`, or `/ru/book-a-demo`. */
export const localePath = (locale: string, path = "") =>
  (locale === routing.defaultLocale ? path : `/${locale}${path}`) || "/";
