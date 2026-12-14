"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Content } from "@/content";
import { RichText } from "@/components/ui/RichText";
import { useFinePointer } from "@/lib/useFinePointer";
import s from "./Faq.module.css";

const EASE = [0.2, 0.7, 0.2, 1] as const;
const DURATION = 0.45;

/** Milliseconds the pointer rests on a question before it opens. */
const INTENT = 110;
/** The list reflows as it opens: ignore hovers until it settles. */
const LOCK = 480;

export function Faq({
  copy,
  actions,
}: {
  /** Answers take `[label](href)` links and line breaks. */
  copy: Content["faq"];
  /** Links that do something on the page instead, by href. */
  actions?: Record<string, () => void>;
}) {
  // first one open: the access question is the one everybody arrives with
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const fine = useFinePointer();

  const openRef = useRef(open);
  openRef.current = open;
  const under = useRef<number | null>(null);
  const locked = useRef(false);
  const intent = useRef(0);
  const unlock = useRef(0);

  const show = useCallback((index: number) => {
    setOpen(index);
    locked.current = true;
    window.clearTimeout(unlock.current);
    unlock.current = window.setTimeout(() => {
      locked.current = false;
      // the pointer moved on while the list was moving: follow it now
      const now = under.current;
      if (now !== null && now !== openRef.current) show(now);
    }, LOCK);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(intent.current);
      window.clearTimeout(unlock.current);
    },
    [],
  );

  function enter(index: number) {
    if (!fine) return;
    under.current = index;
    window.clearTimeout(intent.current);
    if (index === open || locked.current) return;
    intent.current = window.setTimeout(() => {
      if (under.current === index && !locked.current) show(index);
    }, INTENT);
  }

  function leave(index: number) {
    if (under.current === index) under.current = null;
    window.clearTimeout(intent.current);
  }

  return (
    <section className={`wrap sec ${s.faq}`} id="faq" aria-labelledby={`${baseId}-title`}>
      <div className={s.head}>
        <h2 className="h-section" id={`${baseId}-title`}>
          {copy.title}
        </h2>
      </div>

      <div>
        {copy.items.map((item, i) => (
          <Item
            key={item.q}
            id={`${baseId}-${i}`}
            item={item}
            actions={actions}
            open={open === i}
            onToggle={() => (open === i ? setOpen(null) : show(i))}
            onEnter={() => enter(i)}
            onLeave={() => leave(i)}
          />
        ))}
      </div>
    </section>
  );
}

function Item({
  id,
  item,
  actions,
  open,
  onToggle,
  onEnter,
  onLeave,
}: {
  id: string;
  item: { q: string; a: string };
  actions?: Record<string, () => void>;
  open: boolean;
  onToggle: () => void;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <div className={s.item} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className={s.question}
        >
          {item.q}
          <Indicator open={open} />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={id}
            role="region"
            aria-label={item.q}
            key="panel"
            className={s.answer}
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: reduce ? 0.01 : DURATION, ease: EASE }}
          >
            <m.p
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: reduce
                  ? { duration: 0.01 }
                  : { duration: 0.4, delay: 0.12, ease: EASE },
              }}
              exit={{
                opacity: 0,
                y: reduce ? 0 : 8,
                transition: { duration: reduce ? 0.01 : 0.2 },
              }}
            >
              <RichText actions={actions}>{item.a}</RichText>
            </m.p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* scale along the stroke, then turn it: the other order would skew it */
const stroke = ({ rotate = 0, scaleX = 1 }: { rotate?: unknown; scaleX?: unknown }) =>
  `rotate(${rotate}) scaleX(${scaleX})`;

/** A plus that turns into a slightly larger cross. */
function Indicator({ open }: { open: boolean }) {
  const reduce = useReducedMotion();
  const transition = { duration: reduce ? 0.01 : DURATION, ease: EASE };

  return (
    <span aria-hidden="true" className={s.sign}>
      {[
        { closed: 0, opened: 45 },
        { closed: 90, opened: -45 },
      ].map(({ closed, opened }) => (
        <m.span
          key={closed}
          initial={false}
          animate={{ rotate: `${open ? opened : closed}deg`, scaleX: open ? 1.35 : 1 }}
          transition={transition}
          transformTemplate={stroke}
        />
      ))}
    </span>
  );
}
