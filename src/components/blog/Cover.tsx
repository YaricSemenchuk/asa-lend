import { edits } from "@/content/blog";
import { pictureUrl, type Post } from "@/lib/posts";
import s from "./Blog.module.css";

/** The picture of a post, in the list (`card`) or over the article (`post`). */
export function Cover({ post, variant }: { post: Post; variant: "card" | "post" }) {
  const drawn = edits[post.slug]?.cover;
  const src = drawn?.[variant] ?? pictureUrl(post.cover);
  if (!src) return null;

  const [frame, width, height] =
    variant === "card" ? [s.forCard, 720, 378] : [s.forPost, 1200, 560];
  return (
    <picture className={`${s.cover} ${frame}`}>
      {drawn && <source media="(max-width: 767px)" srcSet={drawn.phone} />}
      <img src={src} alt={drawn?.alt ?? ""} width={width} height={height} fetchPriority="high" />
    </picture>
  );
}
