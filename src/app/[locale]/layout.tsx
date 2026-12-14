import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { JetBrains_Mono, Rubik, Sora } from "next/font/google";
import type { ReactNode } from "react";

import { localePath, routing, type Locale } from "@/i18n/routing";
import { getContent } from "@/content";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { CookieBanner } from "@/components/CookieBanner";
import { SITE } from "@/lib/site";
import "../globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-sora",
  display: "swap",
});

// Only the Cyrillic locales read in Rubik (see landing.css), so it is not
// worth a preload on the English page.
const rubik = Rubik({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
  preload: false,
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

/** BCP-47 tags for <html lang> and hreflang. Our route segment is "uk". */
const HTML_LANG: Record<Locale, string> = { en: "en", ru: "ru", uk: "uk" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const c = getContent(locale);

  return {
    metadataBase: new URL(SITE),
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: localePath(locale),
      languages: Object.fromEntries([
        ...routing.locales.map((l) => [HTML_LANG[l], localePath(l)]),
        ["x-default", localePath(routing.defaultLocale)],
      ]),
    },
    openGraph: {
      type: "website",
      url: localePath(locale),
      siteName: "Promobile",
      title: c.meta.title,
      description: c.meta.description,
      locale: HTML_LANG[locale],
    },
    twitter: {
      card: "summary_large_image",
      title: c.meta.title,
      description: c.meta.description,
    },
    robots: { index: true, follow: true },
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // opts this subtree into static rendering
  setRequestLocale(locale);

  return (
    // The design is light only, so the theme is pinned. lib/theme.ts and
    // ThemeSwitch still work: bring back themeBootScript and the switch once
    // there are dark frames to build from.
    <html
      lang={HTML_LANG[locale]}
      data-theme="light"
      className={`${sora.variable} ${rubik.variable} ${jetbrains.variable}`}
    >
      <body>
        {/* client components read the active locale from here */}
        <NextIntlClientProvider>
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>
        {/* the tags load from here, once their category is accepted */}
        <CookieBanner copy={getContent(locale).cookies} locale={locale} />
      </body>
    </html>
  );
}
