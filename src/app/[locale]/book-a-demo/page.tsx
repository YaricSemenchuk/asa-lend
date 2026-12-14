import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { localePath, routing } from "@/i18n/routing";
import { getContent } from "@/content";
import { Nav } from "@/components/nav/Nav";
import { DemoForm } from "@/components/demo/DemoForm";
import { DemoPreview } from "@/components/demo/DemoPreview";
import s from "@/components/demo/Demo.module.css";

const PATH = "/book-a-demo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { title, description } = getContent(locale).demo.meta;

  return {
    title,
    description,
    alternates: {
      canonical: localePath(locale, PATH),
      languages: Object.fromEntries([
        ...routing.locales.map((l) => [l, localePath(l, PATH)]),
        ["x-default", localePath(routing.defaultLocale, PATH)],
      ]),
    },
    openGraph: {
      type: "website",
      url: localePath(locale, PATH),
      siteName: "Promobile",
      title,
      description,
      locale,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function BookDemoPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const c = getContent(locale);

  return (
    <div className={s.page}>
      <Nav nav={c.nav} dock={false} />

      <main className={`wrap ${s.content}`}>
        <div className={s.intro}>
          <h1 className="h-hero">{c.demo.title}</h1>
          <p>{c.demo.lede}</p>
        </div>
        <DemoForm copy={c.demo} locale={locale} />
        <DemoPreview alt={c.demo.previewAlt} />
      </main>
    </div>
  );
}
