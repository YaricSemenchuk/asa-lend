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
  localePrefix: "always",
});
