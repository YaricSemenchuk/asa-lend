import { edits } from "@/content/blog";
import { SITE } from "./site";

/**
 * Blog posts. They are written in the CMS behind www.promobile.app/studio; the
 * server there reads it and hands the published ones out as JSON.
 */
const SOURCE = `${SITE}/api/posts`;

export type Block =
  | { type: "lead" | "paragraph" | "heading" | "subheading" | "quote"; text: string }
  | { type: "list"; ordered?: boolean; items?: string[] }
  | { type: "image"; src?: string; alt?: string; caption?: string }
  | { type: "cta"; title?: string; text?: string; cta?: string; href?: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category?: string;
  tags?: string[];
  /** A plain day, YYYY-MM-DD. */
  date?: string;
  /** "8 min read" */
  readTime?: string;
  cover?: string;
  author?: { name?: string; role?: string };
  blocks?: Block[];
  _updatedAt?: string;
};

/**
 * Throws when the CMS does not answer: Next then keeps serving the last page it
 * built. A build has no last page, so it starts with an empty blog, which the
 * first visits replace.
 */
export async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch(SOURCE, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`${SOURCE} answered ${res.status}`);
    const { posts } = (await res.json()) as { posts?: Post[] };
    return (posts ?? []).filter((post) => post.slug && post.title).map(edited);
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("[blog] building without posts:", error);
    return [];
  }
}

/** The day can come from content/blog.ts; a post is not changed before it is out. */
function edited(post: Post): Post {
  const date = edits[post.slug]?.date;
  if (!date) return post;
  const changed = post._updatedAt ?? "";
  return { ...post, date, _updatedAt: changed > date ? changed : date };
}

export async function getPost(slug: string) {
  return (await getPosts()).find((post) => post.slug === slug);
}

/** What the post is about, as chips: its section and its first tag. */
export const topics = (post: Post) =>
  [...new Set([post.category, post.tags?.[0]])].filter((t): t is string => !!t);

/** "8 min" out of "8 min read". */
export const minutes = (post: Post) => post.readTime?.replace(/\s*read$/i, "") ?? "";

/** The post's day in words; "" when the CMS has none or it is not a date. */
export function publishedOn(post: Post) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date ?? "")) return "";
  const date = new Date(`${post.date}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** The CMS stores pictures of the old site by their path on it. */
export const pictureUrl = (src?: string) => (src?.startsWith("/") ? `${SITE}${src}` : src);
