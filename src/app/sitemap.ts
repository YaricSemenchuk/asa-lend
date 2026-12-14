import type { MetadataRoute } from "next";
import { localePath, routing } from "@/i18n/routing";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/book-a-demo"].flatMap((path) =>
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
