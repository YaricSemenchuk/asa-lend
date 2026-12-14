"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import type { Content } from "@/content";
import s from "./Team.module.css";

/** What is on screen from which millisecond: messages seen, and who is typing. */
const STEPS = [
  { at: 0, seen: 0, typing: false },
  { at: 300, seen: 1, typing: false },
  { at: 1300, seen: 1, typing: true },
  { at: 2900, seen: 2, typing: false },
  { at: 4600, seen: 3, typing: false },
  { at: 5700, seen: 3, typing: true },
  { at: 7000, seen: 4, typing: false },
];
const FADE_AT = 10_400;
const CYCLE = 11_000;

export function Team({ copy }: { copy: Content["team"] }) {
  const titleId = useId();

  return (
    <section className={`wrap sec ${s.team}`} aria-labelledby={titleId}>
      <div>
        <h2 className="h-section" id={titleId}>
          {copy.title}
        </h2>
        <p className={`text ${s.lede}`}>{copy.lede}</p>
        <ul className={s.points} aria-label={copy.pointsLabel}>
          {copy.points.map((point, i) => (
            <li key={point}>
              <span className={s.tile}>{ICONS[i]}</span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      <Dialog messages={copy.dialog} label={copy.dialogAlt} />
    </section>
  );
}

/**
 * A support thread that plays itself: client, reply, client, reply. Loops while
 * it is on screen and starts over on the way back. With reduced motion it is
 * simply the finished thread.
 */
function Dialog({ messages, label }: { messages: string[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -8% 0px" });
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(STEPS[0]);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!inView || reduce) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    const play = () => {
      setFading(false);
      setStep(STEPS[0]);
      STEPS.slice(1).forEach((next) => later(() => setStep(next), next.at));
      later(() => setFading(true), FADE_AT);
      later(play, CYCLE);
    };
    setPlaying(true);
    play();

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [inView, reduce]);

  const animated = playing && !reduce;
  const { seen, typing } = animated ? step : STEPS[STEPS.length - 1];

  return (
    <div ref={ref} className={s.dialog} data-out={animated && fading} role="img" aria-label={label}>
      {messages.map((text, i) => {
        const client = i % 2 === 0;
        const arrived = i < seen;
        return (
          <div key={text} className={`${s.message} ${client ? s.client : ""}`} aria-hidden="true">
            <div className={`${s.line} ${arrived ? (animated ? s.arrived : "") : s.hidden}`}>
              {!client && <span className={s.avatar}>P</span>}
              <div className={s.bubble}>{text}</div>
            </div>
            {typing && i === seen && (
              <div className={`${s.line} ${s.typing} ${s.arrived}`}>
                <span className={s.avatar}>P</span>
                <div className={s.bubble}>
                  <span className={s.dots}>
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** chat, setup, check-ins, roadmap: one per point of the copy */
const ICONS = [
  <svg key="chat" {...stroke}>
    <path d="M14 19c3.771 0 5.657 0 6.828-1.172S22 14.771 22 11s0-5.657-1.172-6.828S17.771 3 14 3h-4C6.229 3 4.343 3 3.172 4.172S2 7.229 2 11s0 5.657 1.172 6.828c.653.654 1.528.943 2.828 1.07" />
    <path d="M12 11v.01M8 11v.01m8-.01v.01M14 19c-1.236 0-2.598.5-3.841 1.145c-1.998 1.037-2.997 1.556-3.489 1.225s-.399-1.355-.212-3.404L6.5 17.5" />
  </svg>,
  <svg key="setup" {...stroke}>
    <path d="M3 5h4m14 0H11m-8 7h12m6 0h-2M3 19h2m16 0H9" />
    <circle cx="9" cy="5" r="2" />
    <circle cx="17" cy="12" r="2" />
    <circle cx="7" cy="19" r="2" />
  </svg>,
  <svg key="sync" {...stroke}>
    <path d="M22 12c0 6-4.39 10-9.806 10C7.792 22 4.24 19.665 3 16m-1-4C2 6 6.39 2 11.807 2C16.208 2 19.758 4.335 21 8" />
    <path d="m7 17l-4-1l-1 4M17 7l4 1l1-4" />
  </svg>,
  <svg key="roadmap" {...stroke}>
    <path d="M4 15h13.865a1 1 0 0 0 .768-1.64L15 9l3.633-4.36A1 1 0 0 0 17.865 3H4v18" />
  </svg>,
];
