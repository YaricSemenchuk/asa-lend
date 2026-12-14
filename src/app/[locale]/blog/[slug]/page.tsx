import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { blog } from "@/content/blog";
import { Link } from "@/i18n/navigation";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { Contents } from "@/components/blog/Contents";
import { Cover } from "@/components/blog/Cover";
import { JsonLd } from "@/components/ui/JsonLd";
import { contents, layOut } from "@/lib/article";
import { pageMetadata } from "@/lib/metadata";
import { getPost, getPosts, minutes, pictureUrl, publishedOn, topics } from "@/lib/posts";
import { SITE } from "@/lib/site";
import b from "@/components/blog/Blog.module.css";
import s from "@/components/blog/Article.module.css";

type Props = { params: Promise<{ locale: string; slug: string }> };

// a post published after the build gets its page on the first visit
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Article not found — Promobile", robots: { index: false } };

  const cover = pictureUrl(post.cover);
  const meta = pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: `${post.title} — Promobile Blog`,
    description: post.excerpt,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      title: post.title,
      images: cover,
      publishedTime: publishedOn(post) ? post.date : undefined,
      modifiedTime: post._updatedAt,
      section: post.category,
      tags: post.tags,
    },
    twitter: {
      card: cover ? "summary_large_image" : "summary",
      title: post.title,
      description: post.excerpt,
      images: cover,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = await getPost(slug);
  if (!post) notFound();

  const parts = layOut(post.blocks);
  const list = contents(parts);
  const chips = topics(post);
  const facts = [
    { label: blog.timeToRead, value: minutes(post) },
    { label: blog.published, value: publishedOn(post) },
  ].filter(({ value }) => value);

  const url = `${SITE}/blog/${slug}`;
  const cover = pictureUrl(post.cover);
  const author = post.author?.name;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url,
          mainEntityOfPage: url,
          image: cover ? [cover] : undefined,
          datePublished: publishedOn(post) ? post.date : undefined,
          dateModified: post._updatedAt ?? post.date,
          articleSection: post.category,
          keywords: post.tags?.join(", ") || undefined,
          author: author && {
            // "Promobile Team" is not a person
            "@type": /\bteam\b/i.test(author) ? "Organization" : "Person",
            name: author,
          },
          publisher: { "@type": "Organization", name: "Promobile", url: SITE },
        }}
      />

      <div className="wrap">
        <nav aria-label={blog.breadcrumbLabel}>
          <ol className={s.crumbs}>
            <li>
              <Link href="/blog">{blog.title}</Link>
              <img src="/icons/crumb.svg" alt="" width={12} height={20} />
            </li>
            <li>
              <span aria-current="page">{post.title}</span>
            </li>
          </ol>
        </nav>

        <header className={s.intro}>
          {chips.length > 0 && (
            <ul className={s.topics}>
              {chips.map((topic) => (
                <li key={topic} className={b.topic}>
                  {topic}
                </li>
              ))}
            </ul>
          )}
          <h1 className="h-hero">{post.title}</h1>
          <p className={s.lede}>{post.excerpt}</p>
          {facts.length > 0 && (
            <dl className={s.facts}>
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        <Cover post={post} variant="post" />

        <div className={s.content}>
          {list.length > 0 && <Contents label={blog.contents} items={list} />}
          <ArticleBody parts={parts} />
        </div>
      </div>
    </>
  );
}
