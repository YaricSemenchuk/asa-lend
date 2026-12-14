"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { useReducedMotion } from "motion/react";

type Props = {
  to: number;
  from?: number;
  /** Starts the count, and replays it every time this turns true again. */
  run: boolean;
  /** Milliseconds before the digits move, to land with the CSS entrance. */
  delay?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  style?: CSSProperties;
};

const DURATION = 900;

/**
 * A figure inside a product picture. Unlike CountUp it is driven by the scene
 * it belongs to and not by its own place on the screen, and it can count down.
 */
export function Num({
  to,
  from = 0,
  run,
  delay = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
  style,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  // the pictures are the English product UI in every locale
  const format = (v: number) =>
    prefix +
    v.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) +
    suffix;
  const formatRef = useRef(format);
  formatRef.current = format;

  useEffect(() => {
    const el = ref.current;
    if (!el || !run || reduce) return;

    const start = performance.now() + delay;
    let frame = 0;
    const step = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / DURATION));
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatRef.current(from + (to - from) * eased);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    step(performance.now());

    return () => {
      cancelAnimationFrame(frame);
      el.textContent = formatRef.current(to);
    };
  }, [run, reduce, to, from, delay]);

  return (
    <span ref={ref} className={className} style={style}>
      {format(to)}
    </span>
  );
}
