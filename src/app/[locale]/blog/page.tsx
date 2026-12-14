import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { blog } from "@/content/blog";
import { PostCard } from "@/components/blog/PostCard";
import { PostList } from "@/components/blog/PostList";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { getPosts, publishedOn, topics } from "@/lib/posts";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/blog", ...blog.meta });
}

export default async function BlogPage({ params }: Props) {
  setRequestLocale((await params).locale);
  const posts = await getPosts();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Promobile Blog",
          description: blog.meta.description,
          url: `${SITE}/blog`,
          publisher: { "@type": "Organization", name: "Promobile", url: SITE },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: `${SITE}/blog/${post.slug}`,
            datePublished: publishedOn(post) ? post.date : undefined,
          })),
        }}
      />
      <PostList
        topics={[...new Set(posts.flatMap(topics))]}
        cards={posts.map((post) => ({
          slug: post.slug,
          topics: topics(post),
          card: <PostCard post={post} />,
        }))}
      />
    </>
  );
}
