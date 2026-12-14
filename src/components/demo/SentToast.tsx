"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "@/components/motion/variants";
import type { Content } from "@/content";
import s from "./Demo.module.css";

const VISIBLE_MS = 6000;

/** Goes away by itself, but not from under the pointer or the focus. */
export function SentToast({
  copy,
  open,
  onClose,
}: {
  copy: Content["demo"];
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!open || held) return;
    const t = window.setTimeout(onClose, VISIBLE_MS);
    return () => window.clearTimeout(t);
  }, [open, held, onClose]);

  return (
    // always in the page, or the message would not be announced
    <div role="status" className={s.toastSlot}>
      <AnimatePresence onExitComplete={() => setHeld(false)}>
        {open && (
          <m.div
            className={s.toast}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: reduce ? 0.01 : 0.28, ease: EASE }}
            onPointerEnter={() => setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
          >
            <img src="/icons/demo/toast-check.svg" alt="" width={24} height={24} />
            <div>
              <p className={s.toastTitle}>{copy.sentTitle}</p>
              <p>{copy.sentBody}</p>
            </div>
            <button type="button" onClick={onClose} aria-label={copy.close}>
              <img src="/icons/demo/toast-close.svg" alt="" width={24} height={24} />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
