import { Fragment } from "react";
import { Link } from "@/i18n/navigation";
import type { LegalDoc, LegalTable } from "@/content/legal";
import s from "./Legal.module.css";

export function LegalArticle({
  doc,
  updatedLabel,
}: {
  doc: LegalDoc;
  updatedLabel: string;
}) {
  return (
    // the documents are in English whatever the language of the page
    <article className={s.article} lang="en">
      <h2 className="h-section">{doc.title}</h2>
      <p className={s.updated}>
        {updatedLabel} {doc.updated}
      </p>
      <p className={s.lede}>{doc.lede}</p>

      {doc.sections.map((section) => (
        <Fragment key={section.title}>
          <h3>{section.title}</h3>
          {section.body.map((block, i) =>
            typeof block === "string" ? (
              <p key={i}>
                <Text>{block}</Text>
              </p>
            ) : (
              <Table key={i} table={block} />
            ),
          )}
        </Fragment>
      ))}
    </article>
  );
}

/* The roles are spelled out because a phone lays the rows out as blocks, and a
   table that is not displayed as one stops being read out as one. */
function Table({ table }: { table: LegalTable }) {
  return (
    <table role="table" className={s.table}>
      <thead role="rowgroup">
        <tr role="row">
          {table.head.map((title) => (
            <th key={title} role="columnheader" scope="col">
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {table.rows.map((row) => (
          <tr key={row[0]} role="row">
            {row.map((cell, i) => (
              <td key={i} role="cell" data-label={table.head[i]}>
                <Text>{cell}</Text>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Plain text with `[label](href)` links. */
function Text({ children }: { children: string }) {
  // split() with two groups: text, label, href, text, label, href, ... text
  const parts = children.split(/\[([^\]]+)\]\(([^)]+)\)/);

  return parts.map((part, i) => {
    if (i % 3 === 0) return part;
    if (i % 3 === 2) return null;

    const href = parts[i + 1];
    if (href.startsWith("/")) {
      return (
        <Link key={i} href={href}>
          {part}
        </Link>
      );
    }
    return (
      <a
        key={i}
        href={href}
        {...(href.startsWith("https:") && { target: "_blank", rel: "noopener" })}
      >
        {part}
      </a>
    );
  });
}
