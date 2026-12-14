"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "@/components/motion/variants";
import s from "./Demo.module.css";

/**
 * A select-only combobox: focus never leaves the field, the highlighted option
 * is announced through aria-activedescendant.
 */
export function Select({
  id,
  labelId,
  value,
  placeholder,
  muted = false,
  options,
  onChange,
  invalid,
  describedBy,
}: {
  id: string;
  labelId: string;
  value: string;
  placeholder?: string;
  /** Draws the value like a placeholder: a default nobody has confirmed yet. */
  muted?: boolean;
  options: readonly string[];
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const show = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
    // Safari does not focus a button on click, and the keyboard needs it
    field.current?.focus({ preventScroll: true });
  };

  const pick = (index: number) => {
    onChange(options[index]);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    // a menu that opened below the fold is of no use
    menu.current?.scrollIntoView({
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, reduce]);

  // keeps the highlighted option inside the list without moving the page
  useEffect(() => {
    const list = menu.current;
    const option = list?.children[active] as HTMLElement | undefined;
    if (!open || !list || !option) return;
    const pad = 8;
    if (option.offsetTop - pad < list.scrollTop) {
      list.scrollTop = option.offsetTop - pad;
    } else if (option.offsetTop + option.offsetHeight + pad > list.scrollTop + list.clientHeight) {
      list.scrollTop = option.offsetTop + option.offsetHeight + pad - list.clientHeight;
    }
  }, [open, active]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = options.length - 1;

    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }

    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };

    if (e.key in moves) {
      e.preventDefault();
      setActive(moves[e.key]);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") {
      pick(active);
    } else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const now = Date.now();
      const text = (now - typed.current.at < 600 ? typed.current.text : "") + e.key.toLowerCase();
      typed.current = { text, at: now };
      const hit = options.findIndex((o) => o.toLowerCase().startsWith(text));
      if (hit >= 0) setActive(hit);
    }
  }

  return (
    <div
      ref={root}
      className={`${s.select} ${open ? s.open : ""}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={field}
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        aria-labelledby={`${labelId} ${id}`}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={s.field}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        <span className={value && (open || !muted) ? "" : s.placeholder}>{value || placeholder}</span>
        <img src="/icons/demo/chevron.svg" alt="" width={24} height={24} />
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            ref={menu}
            id={`${id}-menu`}
            role="listbox"
            aria-labelledby={labelId}
            tabIndex={-1}
            className={s.menu}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: reduce ? 0.01 : 0.14, ease: EASE }}
          >
            {options.map((option, i) => (
              <li
                key={option}
                id={`${id}-${i}`}
                role="option"
                aria-selected={option === value}
                className={i === active ? s.active : undefined}
                // the field keeps the focus
                onMouseDown={(e) => e.preventDefault()}
                onPointerMove={() => setActive(i)}
                onClick={() => pick(i)}
              >
                <span>{option}</span>
                {option === value && (
                  <img src="/icons/demo/option-check.svg" alt="" width={24} height={24} />
                )}
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
