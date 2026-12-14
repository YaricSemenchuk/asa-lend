import type { MetadataRoute } from "next";
import { comparePages } from "@/content/compare";
import { legalDocs } from "@/content/legal";
import { localePath, routing } from "@/i18n/routing";
import { getPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: { path: string; lastModified?: string }[] = [
    ...["", "/pricing", "/vs", "/blog", "/book-a-demo"].map((path) => ({ path })),
    ...(await getPosts()).map((post) => ({
      path: `/blog/${post.slug}`,
      lastModified: post._updatedAt ?? post.date,
    })),
    ...comparePages.map(({ slug }) => ({ path: `/vs/${slug}` })),
    ...legalDocs.map(({ slug }) => ({ path: `/legal/${slug}` })),
  ];

  return pages.flatMap(({ path, lastModified }) =>
    routing.locales.map((locale) => ({
      url: `${SITE}${localePath(locale, path)}`,
      lastModified,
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
