"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import s from "./Button.module.css";

type Variant = "primary" | "secondary" | "light";
type Size = "md" | "sm";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled,
}: Props) {
  const reduce = useReducedMotion();
  const cls = `${s.btn} ${s[variant]} ${size === "sm" ? s.sm : ""} ${className}`;

  // hover lifts by a pixel, the press sinks it back and shrinks a touch
  // (still passed when empty, or the markup would differ from the server's)
  const gestures =
    reduce || disabled
      ? { whileHover: {}, whileTap: {} }
      : {
          whileHover: { y: -1 },
          whileTap: { y: 0, scale: 0.98, transition: { duration: 0.08 } },
          transition: { duration: 0.2, ease: EASE },
        };

  if (href) {
    return (
      <m.a href={href} className={cls} onClick={onClick} {...gestures}>
        {children}
      </m.a>
    );
  }

  return (
    <m.button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
      {...gestures}
    >
      {children}
    </m.button>
  );
}
