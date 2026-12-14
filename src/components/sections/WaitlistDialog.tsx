"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";
import { Button } from "@/components/ui/Button";
import { EASE } from "@/components/motion/variants";

type State = "idle" | "sending" | "done" | "error";

export function WaitlistDialog({
  copy,
  open,
  onClose,
  locale,
}: {
  copy: Content["waitlist"];
  open: boolean;
  onClose: () => void;
  locale: string;
}) {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(email)) {
      setError(copy.errorEmail);
      setState("error");
      return;
    }
    setState("sending");
    setError(null);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
    } catch {
      setError(copy.errorGeneric);
      setState("error");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[100] grid place-items-center p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.18 }}
        >
          <div
            className="absolute inset-0 bg-[var(--bg-overlay)]"
            onClick={onClose}
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={copy.title}
            className="relative w-full max-w-[420px] rounded-[32px] bg-[var(--bg-page)] p-6 shadow-[0_24px_64px_var(--black-16)]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: reduce ? 0.01 : 0.22, ease: EASE }}
          >
            <h2 className="text-xl font-semibold leading-7">{copy.title}</h2>

            {state === "done" ? (
              <p className="mt-2 text-[var(--text-secondary)]">{copy.done}</p>
            ) : (
              <>
                <p className="mt-2 text-[var(--text-secondary)]">{copy.lede}</p>
                <form onSubmit={submit} className="mt-6 grid gap-3">
                  <label
                    htmlFor="waitlist-email"
                    className="text-sm font-semibold"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    ref={inputRef}
                    id="waitlist-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    placeholder={copy.emailPlaceholder}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state === "error") setState("idle");
                    }}
                    aria-invalid={state === "error"}
                    aria-describedby={error ? "waitlist-error" : undefined}
                    className="h-12 rounded-2xl bg-[var(--bg-field)] px-4 placeholder:text-[var(--text-tertiary)]"
                  />
                  {error && (
                    <p id="waitlist-error" className="text-sm text-[var(--status-error-text)]">
                      {error}
                    </p>
                  )}
                  <Button type="submit" disabled={state === "sending"} className="mt-1">
                    {state === "sending" ? copy.submitting : copy.submit}
                  </Button>
                </form>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              className="mt-4 cursor-pointer text-sm font-semibold text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--text-accent)]"
            >
              {copy.close}
            </button>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
