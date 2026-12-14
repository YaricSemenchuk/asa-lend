import type { ReactNode } from "react";
import { vars } from "@/lib/vars";
import s from "./BentoUi.module.css";

/* The parts the bento pictures are drawn with. Coordinates are Figma pixels of
   the card, and `y` is the middle of the element because that is how rows line
   up. Anything with a second state (`to`, `then`, a second child) moves to it
   while the card is hovered, focused or tapped; `delay` staggers the rows. */

export type Tone = "muted" | "success" | "warning";

type At = { x: number; y: number; delay?: number };

const at = ({ x, y, delay = 0 }: At) => ({ left: x, top: y, "--d": `${delay}s` });

export function Window({ x, w, h, scale = 1 }: { x: number; w: number; h: number; scale?: number }) {
  return (
    <span className={s.window} style={vars({ left: x, top: 32, width: w, height: h, "--z": scale })}>
      <i />
      <i />
      <i />
    </span>
  );
}

export function Text({
  size,
  strong,
  muted,
  phase,
  children,
  ...pos
}: At & {
  size: number;
  strong?: boolean;
  muted?: boolean;
  /** Only on the card before ("out") or after ("in") the change. */
  phase?: "in" | "out";
  children: ReactNode;
}) {
  return (
    <span
      className={`${s.text} ${strong ? s.strong : ""} ${muted ? s.muted : ""} ${phase ? s[phase] : ""}`}
      style={vars({ ...at(pos), fontSize: size })}
    >
      {children}
    </span>
  );
}

/** An integer that runs from one value to the other in pure CSS. */
export function Count({
  from,
  to,
  prefix = "",
  suffix = "",
}: {
  from: number;
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <span
      className={s.count}
      style={vars({ "--from": from, "--to": to, "--pre": `"${prefix}"`, "--suf": `"${suffix}"` })}
    />
  );
}

/** One label, or two that cross-fade in place. */
function Swap({ children }: { children: string | [string, string] }) {
  const [first, second] = Array.isArray(children) ? children : [children];
  return (
    <span className={s.swap}>
      <span>{first}</span>
      {second && <span>{second}</span>}
    </span>
  );
}

export function Tag({
  tone = "muted",
  then,
  w,
  nextW,
  scale = 1,
  phase,
  pop,
  children,
  ...pos
}: At & {
  tone?: Tone;
  /** Tone it ends up in. */
  then?: Tone;
  /** Fixed width, needed when the label changes. */
  w?: number;
  nextW?: number;
  scale?: number;
  phase?: "in" | "out";
  /** Starts a little faded and small, comes up when the card is on. */
  pop?: boolean;
  children: ReactNode | [string, string];
}) {
  const fixed = w !== undefined;
  const label = children as string | [string, string];
  const swaps = fixed && (typeof children === "string" || Array.isArray(children));
  return (
    <span
      className={`${s.tag} ${phase ? s[phase] : ""} ${pop ? s.pop : ""}`}
      data-tone={tone}
      data-then={then}
      style={vars({
        ...at(pos),
        "--z": scale,
        ...(fixed ? { width: w, "--next-w": `${nextW ?? w}px` } : { paddingInline: 7.75 * scale }),
      })}
    >
      {swaps ? <Swap>{label}</Swap> : (children as ReactNode)}
    </span>
  );
}

export function Bar({
  w,
  h = 5,
  from,
  to,
  phase,
  ...pos
}: At & { w: number; h?: number; from: number; to: number; phase?: "in" | "out" }) {
  return (
    <span
      className={`${s.bar} ${phase ? s[phase] : ""}`}
      style={vars({ ...at(pos), width: w, height: h, "--from": `${from}%`, "--to": `${to}%` })}
    >
      <i />
    </span>
  );
}

export function Select({ w, children, ...pos }: At & { w: number; children: string | [string, string] }) {
  return (
    <span
      className={`${s.select} ${Array.isArray(children) ? s.changes : ""}`}
      style={vars({ ...at(pos), width: w })}
    >
      <Swap>{children}</Swap>
    </span>
  );
}

export function Avatar({
  tone,
  children,
  ...pos
}: At & { tone: "accent" | "success" | "warning" | "neutral"; children: string }) {
  return (
    <span className={s.avatar} data-tone={tone} style={vars(at(pos))}>
      {children}
    </span>
  );
}

/** A radio card. `on` is the state at rest, the other one takes over. */
export function Option({ y, h, on }: { y: number; h: number; on?: boolean }) {
  return (
    <span className={`${s.option} ${on ? s.picked : ""}`} style={{ top: y, height: h }}>
      <i />
    </span>
  );
}

export function Cancel({ phase, ...pos }: At & { phase?: "out" }) {
  return (
    <span className={`${s.cancel} ${phase ? s[phase] : ""}`} style={vars(at(pos))}>
      Cancel
    </span>
  );
}
