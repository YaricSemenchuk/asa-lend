"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";

type Progress = {
  /** 0 when the stage has just pinned, 1 when it lets go. */
  p: number;
  track: DOMRect;
};

/** Where a sticky stage stops, how far it travels, and where the track starts. */
export function measureTrack(track: HTMLElement) {
  const stage = track.firstElementChild as HTMLElement;
  return {
    top: parseFloat(getComputedStyle(stage).top) || 0,
    span: Math.max(1, track.offsetHeight - stage.offsetHeight),
    rect: track.getBoundingClientRect(),
  };
}

/**
 * Calls back with the progress of a pinned stage (the first child of `track`),
 * at most once a frame. Measured on scroll and not with an observer because the
 * caller needs the position in between, not just the crossing.
 */
export function useScrollProgress(
  track: RefObject<HTMLElement | null>,
  onProgress: (progress: Progress) => void,
) {
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!track.current) return;
      const { top, span, rect } = measureTrack(track.current);
      const p = Math.min(1, Math.max(0, (top - rect.top) / span));
      callback.current({ p, track: rect });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [track]);
}
