import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { getContent } from "@/content";
import { blog } from "@/content/blog";
import { Nav } from "@/components/nav/Nav";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Footer } from "@/components/sections/Footer";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";

export default async function BlogLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const c = getContent(locale);

  return (
    <WaitlistProvider copy={c.waitlist} locale={locale}>
      <Nav nav={c.nav} />
      {/* the posts are in English whatever the language of the page */}
      <main lang="en">{children}</main>
      <Footer
        copy={{ ...c.footer, terms: blog.terms }}
        languageGroup={c.nav.languageGroup}
        home="/"
      >
        <ClosingCta copy={{ ...c.cta, ...blog.cta }} />
      </Footer>
    </WaitlistProvider>
  );
}
