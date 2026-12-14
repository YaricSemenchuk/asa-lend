import type { Metadata } from "next";
import { localePath, routing } from "@/i18n/routing";

/** Title, canonical, hreflang and share card of any page but the landing. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  /** Without the language: "/book-a-demo". */
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: Object.fromEntries([
        ...routing.locales.map((l) => [l, localePath(l, path)]),
        ["x-default", localePath(routing.defaultLocale, path)],
      ]),
    },
    openGraph: {
      type: "website",
      url: localePath(locale, path),
      siteName: "Promobile",
      title,
      description,
      locale,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/**
 * The 404 page. Fixed, with a title for every language: "/index.php" arrives as
 * an unknown language, and asking for the locale there turns its 404 into a 500.
 */
export const notFoundMetadata: Metadata = {
  title: "404 — Promobile",
  description: null,
  robots: { index: false, follow: true },
  // not the home page's, which the layout sets
  alternates: {},
};
