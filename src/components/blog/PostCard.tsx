import { Link } from "@/i18n/navigation";
import { blog, edits } from "@/content/blog";
import { minutes, publishedOn, type Post } from "@/lib/posts";
import { Cover } from "./Cover";
import s from "./Blog.module.css";

export function PostCard({ post }: { post: Post }) {
  const { title, excerpt } = edits[post.slug]?.card ?? post;
  const time = minutes(post);
  const day = publishedOn(post);

  return (
    <article>
      <Cover post={post} variant="card" />
      <div className={s.text}>
        <h2 className="h-section">
          <Link href={`/blog/${post.slug}`}>{title}</Link>
        </h2>
        <p>{excerpt}</p>
        <p className={s.meta}>
          {time && (
            <span className={s.time}>
              {blog.timeToRead} {time}
            </span>
          )}
          {day && <time dateTime={post.date}>{day}</time>}
        </p>
      </div>
    </article>
  );
}
