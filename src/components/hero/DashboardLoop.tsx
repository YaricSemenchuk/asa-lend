"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { heroLoop } from "@/lib/links";
import s from "./Hero.module.css";

/** What /hero-anim.html exposes on its window. */
type HeroAnim = { play: () => void; pause: () => void };

/**
 * The product picture under the headline.
 *
 * With a capture configured it plays the video. Without one it plays the coded
 * walkthrough from /hero-anim.html. The poster sits underneath until either is
 * ready, and is all that anybody who asked for reduced motion gets.
 */
export function DashboardLoop({ alt, title }: { alt: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // The iframe is added after hydration: its load event would otherwise be
  // able to fire before React is there to hear it.
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setMounted(true), []);

  const moving = mounted && !reduce;
  const hasVideo = moving && Boolean(heroLoop.mp4 || heroLoop.webm);
  const hasFrame = moving && !hasVideo;

  // Stop decoding and drawing once the hero scrolls away.
  useEffect(() => {
    const host = hostRef.current;
    if (!host || (!hasVideo && !ready)) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        const anim = (
          frameRef.current?.contentWindow as (Window & { heroAnim?: HeroAnim }) | null
        )?.heroAnim;

        if (entry.isIntersecting) {
          void video?.play().catch(() => {});
          anim?.play();
        } else {
          video?.pause();
          anim?.pause();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(host);
    return () => io.disconnect();
  }, [hasVideo, ready]);

  return (
    <div ref={hostRef} className={s.media}>
      <img
        className={`${s.poster} ${hasFrame && ready ? s.covered : ""}`}
        src="/img/hero-poster.webp"
        srcSet="/img/hero-poster.webp 1200w, /img/hero-poster@2x.webp 2400w"
        sizes="(max-width: 1232px) calc(100vw - 32px), 1200px"
        alt={alt}
        width={1200}
        height={680}
        fetchPriority="high"
      />

      {hasVideo && (
        <video
          ref={videoRef}
          className={s.video}
          poster={heroLoop.poster ?? undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        >
          {heroLoop.webm && <source src={heroLoop.webm} type="video/webm" />}
          {heroLoop.mp4 && <source src={heroLoop.mp4} type="video/mp4" />}
        </video>
      )}

      {hasFrame && (
        <iframe
          ref={frameRef}
          className={`${s.frame} ${ready ? s.ready : ""}`}
          src="/hero-anim.html"
          title={title}
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setReady(true)}
        />
      )}
    </div>
  );
}
