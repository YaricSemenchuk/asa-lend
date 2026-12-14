import { hasLocale } from "next-intl";
import { getLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { getContent } from "@/content";
import { notFoundMetadata } from "@/lib/metadata";
import { Nav } from "@/components/nav/Nav";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/Button";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import s from "@/components/not-found/NotFound.module.css";

export const metadata = notFoundMetadata;

export default async function NotFound() {
  const requested = await getLocale();
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const c = getContent(locale);

  return (
    <WaitlistProvider copy={c.waitlist} locale={locale}>
      <Nav nav={c.nav} />
      <main className={`wrap ${s.page}`}>
        <img src="/img/404.svg" alt="404" width={460} height={184} />
        <div className={s.text}>
          <h1 className="h-section">{c.notFound.title}</h1>
          <p>{c.notFound.lede}</p>
        </div>
        <Button variant="secondary" href="/">
          {c.notFound.back}
        </Button>
      </main>
      <Footer copy={c.footer} languageGroup={c.nav.languageGroup} home="/">
        <ClosingCta copy={c.cta} />
      </Footer>
    </WaitlistProvider>
  );
}
