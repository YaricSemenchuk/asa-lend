"use client";

import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Publishes the height of the tallest `[data-text]` in a list as `--tallest`.
 * Lists that open one item at a time reserve that much for every item, so the
 * page below does not jump when a short text replaces a long one.
 */
export function useTallest<T extends HTMLElement>(list: RefObject<T | null>) {
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const texts = Array.from(el.querySelectorAll<HTMLElement>("[data-text]"));
    const measure = () => {
      const tallest = Math.max(0, ...texts.map((text) => text.offsetHeight));
      el.style.setProperty("--tallest", `${tallest}px`);
    };
    const ro = new ResizeObserver(measure);
    texts.forEach((text) => ro.observe(text));
    return () => ro.disconnect();
  }, [list]);
}
