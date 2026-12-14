"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { blog } from "@/content/blog";
import s from "./Blog.module.css";

/** The head of the blog with its topics, and the cards of the chosen one. */
export function PostList({
  topics,
  cards,
}: {
  topics: string[];
  cards: { slug: string; topics: string[]; card: ReactNode }[];
}) {
  const [topic, setTopic] = useState<string | null>(null);
  const shown = cards.filter((c) => !topic || c.topics.includes(topic));

  return (
    <>
      <div className={`wrap ${s.hero}`}>
        <h1 className="h-hero">{blog.title}</h1>
        <p>{blog.lede}</p>
        {topics.length > 0 && (
          <div className={s.topics} role="group" aria-label={blog.filterLabel}>
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                className={s.topic}
                aria-pressed={t === topic}
                onClick={() => setTopic(t === topic ? null : t)}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {shown.length > 0 ? (
        <ul className={s.posts}>
          {shown.map(({ slug, card }) => (
            <li key={slug}>{card}</li>
          ))}
        </ul>
      ) : (
        <p className={`wrap ${s.empty}`}>{blog.empty}</p>
      )}
    </>
  );
}
