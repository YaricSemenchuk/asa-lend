"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import s from "../Mcp.module.css";

const ASSISTANTS = [
  { name: "Claude", icon: "l-claude" },
  { name: "ChatGPT", icon: "l-openai" },
  { name: "Gemini", icon: "l-gemini" },
  { name: "Perplexity", icon: "l-perplexity" },
  { name: "Grok", icon: "l-grok" },
  { name: "Le Chat", icon: "l-mistral" },
  { name: "Cursor", icon: "l-cursor" },
  { name: "GitHub Copilot", icon: "l-githubcopilot" },
  { name: "VS Code", icon: "l-vscode" },
  { name: "DeepSeek", icon: "l-deepseek" },
  { name: "Codex", icon: "l-codex" },
  { name: "Kimi", icon: "l-kimi" },
  { name: "Qwen", icon: "l-qwen" },
  { name: "GLM", icon: "l-zhipu" },
];

/** Milliseconds for one full set to pass. */
const LOOP = 42_000;
/** Time constant of the slow-down under the pointer. */
const BRAKE = 260;
/** Where the row rests with reduced motion: off the edge, so both ends fade. */
const STILL_OFFSET = 120;

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * An endless row of assistants that eases to a stop under the pointer. Driven
 * by script so every tile can fade at the edges on its own: a mask on the row
 * would cut the tiles' backdrop blur off from the card behind them.
 */
export function AssistantTicker({ label, run }: { label: string; run: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const tracks = Array.from(el.children) as HTMLElement[];
    const tiles = Array.from(el.querySelectorAll("li"));

    let centers: number[] = [];
    let width = 0;
    let set = 1;
    let fade = 1;
    let hovered = false;
    let speed = 1;
    let last = 0;
    let frame = 0;

    const paint = () => {
      for (const t of tracks) t.style.transform = `translate3d(${-offset.current}px,0,0)`;
      tiles.forEach((tile, i) => {
        const x = centers[i] - offset.current;
        const t = Math.min(1, Math.max(0, Math.min(x, width - x) / fade));
        tile.style.opacity = smooth(t).toFixed(3);
      });
    };

    const measure = () => {
      for (const t of tracks) t.style.transform = "";
      const box = el.getBoundingClientRect();
      centers = tiles.map((tile) => {
        const r = tile.getBoundingClientRect();
        return r.left - box.left + r.width / 2;
      });
      set = tracks[1].offsetLeft - tracks[0].offsetLeft || 1;
      width = box.width;
      fade = Math.min(190, width * 0.29);
      paint();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(64, now - (last || now));
      last = now;
      speed += ((hovered ? 0 : 1) - speed) * Math.min(1, dt / BRAKE);
      offset.current = (offset.current + (set / LOOP) * speed * dt) % set;
      paint();
    };

    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovered = true;
    };
    const leave = () => {
      hovered = false;
    };

    if (reduce) offset.current = STILL_OFFSET;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    if (run && !reduce) frame = requestAnimationFrame(tick);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [run, reduce]);

  return (
    <div ref={host} className={s.ticker} role="group" aria-label={label}>
      {[false, true].map((clone) => (
        <ul key={String(clone)} className={s.track} aria-hidden={clone}>
          {ASSISTANTS.map((a) => (
            <li key={a.name} className={s.tile}>
              <Icon id={a.icon} />
              {!clone && <span className="sr-only">{a.name}</span>}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
