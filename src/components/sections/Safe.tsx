"use client";

import { useId, useRef, useState } from "react";
import type { Content } from "@/content";
import { Backdrop } from "@/components/ui/Backdrop";
import { safeBlobs } from "@/components/ui/blobs";
import { useScrollProgress } from "@/lib/useScrollProgress";
import s from "./Safe.module.css";

const PICTURES = [
  "/img/safe-preview.webp",
  "/img/safe-limits.webp",
  "/img/safe-conflict.webp",
  "/img/safe-log.webp",
];

export function Safe({ copy }: { copy: Content["safe"] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const titleId = useId();
  const last = copy.items.length - 1;

  useScrollProgress(track, ({ p }) => setActive(Math.round(p * last)));

  return (
    <section className={s.safe} id="safe" aria-labelledby={titleId}>
      <div className={s.track} ref={track}>
        <div className={s.stage}>
          <Backdrop
            name="safe-bg"
            className={s.backdrop}
            blobs={safeBlobs}
            frame={{ width: 1440, height: 824 }}
            align="Max"
            opacity={0.6}
          />

          <h2 className={`h-section ${s.heading}`} id={titleId}>
            {copy.title}
          </h2>

          {copy.items.map((item, i) => (
            <article
              key={item.title}
              className={s.part}
              data-pos={i === active ? "on" : i < active ? "before" : "after"}
              inert={i !== active}
            >
              <div className={s.copy}>
                <h3 className={s.title}>{item.title}</h3>
                <p className={s.lead}>{item.body}</p>
              </div>
              <div className={s.pic}>
                <img
                  src={PICTURES[i]}
                  alt={item.alt}
                  width={1392}
                  height={1408}
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
