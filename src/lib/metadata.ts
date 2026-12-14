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
