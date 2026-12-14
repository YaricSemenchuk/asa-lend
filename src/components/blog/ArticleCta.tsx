"use client";

import { Button } from "@/components/ui/Button";
import { trackCta } from "@/lib/analytics";
import { links } from "@/lib/links";
import s from "./Article.module.css";

/** A call the author puts inside an article. */
export function ArticleCta({
  title,
  text,
  label,
  href,
}: {
  title?: string;
  text?: string;
  label: string;
  href: string;
}) {
  return (
    <aside className={s.note}>
      {title && <h4>{title}</h4>}
      {text && <p>{text}</p>}
      <Button
        // the CMS still writes the address of the old demo page
        href={href === "/demo" ? links.bookDemo : href}
        onClick={() => trackCta("book_demo", "article")}
      >
        {label}
      </Button>
    </aside>
  );
}
