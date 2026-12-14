import { RichText } from "@/components/ui/RichText";
import type { Part } from "@/lib/article";
import { pictureUrl } from "@/lib/posts";
import { ArticleCta } from "./ArticleCta";
import s from "./Article.module.css";

export function ArticleBody({ parts }: { parts: Part[] }) {
  return (
    <article className={s.body}>
      {parts.map((part, i) => {
        switch (part.kind) {
          case "text":
            return (
              <p key={i}>
                <RichText emphasis>{part.text}</RichText>
              </p>
            );
          case "heading":
            return (
              <h2 key={i} id={part.id} className="h-section">
                {part.text}
              </h2>
            );
          case "subheading":
            return <h3 key={i}>{part.text}</h3>;
          case "quote":
            return (
              <blockquote key={i} className={s.note}>
                <RichText emphasis>{part.text}</RichText>
              </blockquote>
            );
          case "facts":
            return (
              <div key={i} className={s.note}>
                {part.title && <h4>{part.title}</h4>}
                <ul>
                  <Items items={part.items} />
                </ul>
              </div>
            );
          case "list":
            return part.ordered ? (
              <ol key={i} className={s.list}>
                <Items items={part.items} />
              </ol>
            ) : (
              <ul key={i} className={s.list}>
                <Items items={part.items} />
              </ul>
            );
          case "image":
            return (
              <figure key={i}>
                <img src={pictureUrl(part.src)} alt={part.alt} loading="lazy" />
                {part.caption && <figcaption>{part.caption}</figcaption>}
              </figure>
            );
          case "cta":
            return <ArticleCta key={i} {...part} />;
        }
      })}
    </article>
  );
}

function Items({ items }: { items: string[] }) {
  return items.map((item, i) => (
    <li key={i}>
      <RichText emphasis>{item}</RichText>
    </li>
  ));
}
