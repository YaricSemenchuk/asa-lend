import type { MetadataRoute } from "next";
import { legalDocs } from "@/content/legal";
import { localePath, routing } from "@/i18n/routing";
import { SITE } from "@/lib/site";

const PATHS = ["", "/book-a-demo", ...legalDocs.map(({ slug }) => `/legal/${slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE}${localePath(locale, path)}`,
      changeFrequency: path ? ("monthly" as const) : ("weekly" as const),
      priority: path ? 0.6 : locale === routing.defaultLocale ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE}${localePath(l, path)}`]),
        ),
      },
    })),
  );
}
