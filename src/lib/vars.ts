import type { CSSProperties } from "react";

/** Inline styles that carry CSS custom properties, which CSSProperties rejects. */
export function vars(style: CSSProperties & Record<`--${string}`, string | number>) {
  return style as CSSProperties;
}
