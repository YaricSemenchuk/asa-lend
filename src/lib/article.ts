import { shortHeadings } from "@/content/blog";
import type { Block } from "./posts";

/** A heading's anchor: "What is Apple Ads automation?" -> "what-is-apple-ads-automation". */
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

export type Part =
  | { kind: "text" | "subheading" | "quote"; text: string }
  | { kind: "heading"; text: string; id: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "facts"; title?: string; items: string[] }
  | { kind: "image"; src: string; alt: string; caption?: string }
  | { kind: "cta"; title?: string; text?: string; label: string; href: string };

const BOLD = /^\*\*([^*]+)\*\*$/;
const LABEL = /^\*\*([^*]+)\*\*/;

/**
 * The CMS blocks as the article lays them out. Lists where every item opens with
 * a bold label are not bullets in the design: one or two of them read as
 * paragraphs, more make a grey card, titled by an all-bold line before it. The
 * labels themselves are plain there, so the asterisks go. A numbered list stays a
 * list; `bullets` trades its numbers for dots.
 */
export function layOut(blocks: Block[] = [], { bullets = false } = {}): Part[] {
  const parts: Part[] = [];
  const ids = new Map<string, number>();

  for (const block of blocks) {
    switch (block.type) {
      case "lead":
      case "paragraph":
        if (block.text?.trim()) parts.push({ kind: "text", text: block.text });
        break;

      case "heading": {
        if (!block.text?.trim()) break;
        const base = slugify(block.text) || "part";
        const seen = ids.get(base) ?? 0;
        ids.set(base, seen + 1);
        parts.push({ kind: "heading", text: block.text, id: seen ? `${base}-${seen + 1}` : base });
        break;
      }

      case "subheading":
        if (block.text?.trim()) parts.push({ kind: "subheading", text: block.text });
        break;

      case "quote":
        // the card already sets a quote apart, so its words are plain in the design
        if (block.text?.trim()) {
          parts.push({ kind: "quote", text: block.text.replace(/\*\*([^*]+)\*\*/g, "$1") });
        }
        break;

      case "list": {
        const source = (block.items ?? []).filter((item) => item.trim());
        if (!source.length) break;
        const items = source.map((item) => item.replace(LABEL, "$1"));
        if (block.ordered || !source.every((item) => LABEL.test(item))) {
          parts.push({ kind: "list", ordered: !!block.ordered && !bullets, items });
        } else if (items.length < 3) {
          parts.push(...items.map((text) => ({ kind: "text" as const, text })));
        } else {
          const before = parts[parts.length - 1];
          const title = before?.kind === "text" ? BOLD.exec(before.text.trim())?.[1] : undefined;
          if (title) parts.pop();
          parts.push({ kind: "facts", title, items });
        }
        break;
      }

      case "image":
        if (block.src) {
          parts.push({
            kind: "image",
            src: block.src,
            alt: block.alt ?? "",
            caption: block.caption,
          });
        }
        break;

      case "cta":
        if (block.cta) {
          parts.push({
            kind: "cta",
            title: block.title,
            text: block.text,
            label: block.cta,
            href: block.href || "/demo",
          });
        }
        break;
    }
  }
  return parts;
}

/** The list next to the article: its headings, in short where there is a short form. */
export const contents = (parts: Part[]) =>
  parts.flatMap((part) =>
    part.kind === "heading"
      ? [{ href: `#${part.id}`, title: shortHeadings[part.text] ?? part.text }]
      : [],
  );
