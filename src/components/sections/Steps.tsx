"use client";

import { useId, useRef } from "react";
import type { Content } from "@/content";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { vars } from "@/lib/vars";
import s from "./Steps.module.css";

type Ring = {
  left: number;
  top: number;
  width: number;
  height?: number;
  r: number;
  delay: number;
};

/** Where the rings start, in percent of the picture: the buttons a step uses. */
const PICTURES: { src: string; rings: Ring[] }[] = [
  {
    src: "/img/step-1.webp",
    rings: [
      { left: 69.17, top: 23.96, width: 22.5, height: 7.5, r: 10, delay: 0 },
      { left: 57.33, top: 46.25, width: 18.83, r: 6, delay: 0.35 },
      { left: 57.33, top: 57.92, width: 18.83, r: 6, delay: 0.53 },
      { left: 57.33, top: 69.58, width: 18.83, r: 6, delay: 0.71 },
    ],
  },
  {
    src: "/img/step-2.webp",
    rings: [
      { left: 22.83, top: 52.29, width: 12.83, r: 6, delay: 0 },
      { left: 47.17, top: 52.29, width: 12.83, r: 6, delay: 0.2 },
      { left: 71.5, top: 52.29, width: 12.83, r: 6, delay: 0.4 },
    ],
  },
  {
    src: "/img/step-3.webp",
    rings: [
      { left: 85.67, top: 45.62, width: 6.33, r: 11, delay: 0 },
      { left: 85.67, top: 58.12, width: 6.33, r: 11, delay: 0.22 },
      { left: 85.67, top: 70.62, width: 6.33, r: 11, delay: 0.44 },
    ],
  },
];

export function Steps({ copy }: { copy: Content["steps"] }) {
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const titleId = useId();

  // Written straight to the cards: this runs every scrolled frame.
  useScrollProgress(track, ({ p, track: rect }) => {
    const position = p * (copy.items.length - 1);
    const onScreen =
      rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.15;

    cards.current.forEach((card, i) => {
      if (!card) return;
      const ahead = i - position;
      const covered = Math.min(1, Math.max(0, -ahead));

      card.style.transform =
        ahead >= 0
          ? `translateY(${(Math.min(ahead, 1) * window.innerHeight).toFixed(1)}px)`
          : `scale(${(1 - 0.05 * covered).toFixed(4)})`;
      card.style.setProperty("--covered", (covered * 0.6).toFixed(3));
      card.dataset.current = String(onScreen && Math.abs(ahead) < 0.2);
    });
  });

  return (
    <section className={`wrap sec ${s.steps}`} aria-labelledby={titleId}>
      <div className={s.track} ref={track}>
        <div className={s.stage}>
          <h2 className="h-section" id={titleId}>
            {copy.title}
          </h2>

          <div className={s.stack}>
            {copy.items.map((item, i) => {
              const picture = PICTURES[i];
              return (
                <article
                  key={item.title}
                  className={s.card}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                >
                  <div className={s.pic}>
                    <div className={s.shot}>
                      <img src={picture.src} alt={item.alt} width={1200} height={960} loading="lazy" />
                      {picture.rings.map((ring, k) => (
                        <i
                          key={k}
                          className={s.ring}
                          style={vars({
                            left: `${ring.left}%`,
                            top: `${ring.top}%`,
                            width: `${ring.width}%`,
                            height: `${ring.height ?? 4.58}%`,
                            borderRadius: ring.r,
                            "--d": `${ring.delay}s`,
                          })}
                        />
                      ))}
                    </div>
                  </div>
                  <div className={s.copy}>
                    <span className={s.label}>{item.label}</span>
                    <h3 className="h-card">{item.title}</h3>
                    <p className="text">{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
