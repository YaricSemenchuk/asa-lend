import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { getContent } from "@/content";
import { pricing } from "@/content/pricing";
import { Nav } from "@/components/nav/Nav";
import { PlanPicker } from "@/components/pricing/PlanPicker";
import { PricingFaq } from "@/components/pricing/PricingFaq";
import { SalesBanner } from "@/components/pricing/SalesBanner";
import { SalesProvider } from "@/components/pricing/SalesProvider";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { plainText } from "@/components/ui/RichText";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import { pageMetadata } from "@/lib/metadata";
import s from "@/components/pricing/Pricing.module.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/pricing", ...pricing.meta });
}

export default async function PricingPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const c = getContent(locale);
  const { hero, standard, enterprise, table, showMore } = pricing;

  return (
    <WaitlistProvider copy={c.waitlist} locale={locale}>
      <SalesProvider
        copy={{ ...pricing.sales, submit: enterprise.cta }}
        form={c.demo}
        locale={locale}
      >
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: pricing.faq.items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: plainText(item.a) },
            })),
          }}
        />

        <Nav nav={c.nav} />

        <main>
          <div className={`wrap ${s.hero}`}>
            <h1 className="h-hero">{hero.title}</h1>
            <p>{hero.lede}</p>
          </div>
          <PlanPicker copy={{ standard, enterprise, table, showMore }} />
          <SalesBanner copy={pricing.banner} />
          <PricingFaq copy={pricing.faq} />
        </main>

        <Footer copy={c.footer} languageGroup={c.nav.languageGroup} home="/">
          <ClosingCta copy={c.cta} />
        </Footer>
      </SalesProvider>
    </WaitlistProvider>
  );
}
