import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { compare, comparePages } from "@/content/compare";
import { Link } from "@/i18n/navigation";
import { links } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import s from "@/components/compare/Compare.module.css";

type Props = { params: Promise<{ locale: string }> };

const copy = compare.index;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/vs", ...copy.meta });
}

export default async function ComparisonsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="wrap">
      <div className={s.indexHead}>
        <h1 className="h-hero">{copy.title}</h1>
        <p>{copy.lede}</p>
      </div>

      <ul className={s.index}>
        {comparePages.map(({ slug, name, product }) => (
          <li key={slug}>
            <Link href={links.versus(slug)}>
              <h2 className="h-card">
                {copy.card} {name}
              </h2>
              <img src="/icons/compare/arrow-right.svg" alt="" width={24} height={24} />
              <p>{product}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
