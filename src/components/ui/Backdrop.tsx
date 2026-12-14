"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import type { Blob } from "./blobs";
import s from "./Backdrop.module.css";

type Props = {
  /** Prefix for the gradient ids, unique on the page. */
  name: string;
  blobs: readonly Blob[];
  /** Figma frame the gradients were drawn in. */
  frame: { width: number; height: number };
  /** Which part of the frame survives when the block is shorter than it. */
  align?: "Mid" | "Max";
  opacity?: number;
  className?: string;
};

/**
 * A slowly drifting gradient field. The whole picture moves as one composited
 * layer: animating every blob repainted the SVG each frame. It stops while the
 * block is off screen, and phones get a baked image from the section's CSS.
 */
export function Backdrop({
  name,
  blobs,
  frame,
  align = "Mid",
  opacity = 1,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const pad = 2600;

  return (
    <div
      ref={ref}
      className={`${s.backdrop} ${inView ? "" : s.off} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${frame.width} ${frame.height}`}
        preserveAspectRatio={`xMidY${align} slice`}
        focusable="false"
      >
        <defs>
          {blobs.map((b, i) => (
            <radialGradient
              key={i}
              id={`${name}-${i}`}
              gradientUnits="userSpaceOnUse"
              cx=".5"
              cy=".5"
              r=".5"
              gradientTransform={`matrix(${b.matrix})`}
            >
              {b.stops.map(([offset, alpha]) => (
                <stop key={offset} offset={offset} stopColor={b.color} stopOpacity={alpha} />
              ))}
            </radialGradient>
          ))}
        </defs>
        <g opacity={opacity}>
          {blobs.map((b, i) => (
            <rect
              key={i}
              x={-pad}
              y={-pad}
              width={frame.width + 2 * pad}
              height={frame.height + 2 * pad}
              fill={`url(#${name}-${i})`}
              opacity={b.opacity}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
