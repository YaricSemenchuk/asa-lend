"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content";
import type { pricing } from "@/content/pricing";
import { Consent } from "@/components/demo/Consent";
import { Row } from "@/components/demo/Row";
import { EASE } from "@/components/motion/variants";
import { Button } from "@/components/ui/Button";
import { trackDemoFormStart, trackLead } from "@/lib/analytics";
import { EMAIL } from "@/lib/email";
import d from "@/components/demo/Demo.module.css";
import s from "./SalesDialog.module.css";

/** How long the thank-you stays up. */
const DONE_MS = 3000;

const FOCUSABLE = "a[href], button:not(:disabled), input:not(:disabled)";

type Props = {
  copy: typeof pricing.sales & { submit: string };
  form: Content["demo"];
  locale: string;
  open: boolean;
  onClose: () => void;
};

export function SalesDialog({ open, ...props }: Props) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className={s.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.18 }}
          onMouseDown={(e) => e.target === e.currentTarget && props.onClose()}
        >
          <Card {...props} />
        </m.div>
      )}
    </AnimatePresence>
  );
}

/** Mounted for as long as the dialog is open, so it always starts empty. */
function Card({ copy, form, locale, onClose }: Omit<Props, "open">) {
  const reduce = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    consent: true, // ticked in the design
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof values, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "failed" | "done">("idle");
  const started = useRef(false);

  // the page stays where it was, and the focus returns to the button that opened it
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    card.current?.querySelector("input")?.focus();
    return () => {
      document.documentElement.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !card.current) return;

      const stops = [...card.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
      const inside = card.current.contains(document.activeElement);
      if (!inside || document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? stops[stops.length - 1] : stops[0])?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (state !== "done") return;
    const t = window.setTimeout(onClose, DONE_MS);
    return () => window.clearTimeout(t);
  }, [state, onClose]);

  function set<F extends keyof typeof values>(field: F, value: (typeof values)[F]) {
    if (!started.current) {
      started.current = true;
      trackDemoFormStart();
    }
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;

    const found: typeof errors = {};
    for (const field of ["name", "company", "email"] as const) {
      if (!values[field].trim()) found[field] = form.errorRequired;
    }
    if (!found.email && !EMAIL.test(values.email.trim())) found.email = form.errorEmail;
    if (!values.consent) found.consent = form.errorRequired;
    setErrors(found);
    const first = (["name", "company", "email", "consent"] as const).find((f) => found[f]);
    if (first) {
      setState("idle");
      card.current?.querySelector<HTMLElement>(`#sales-${first}`)?.focus();
      return;
    }

    setState("sending");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // the team's chat titles a request by this source
        body: JSON.stringify({ ...values, locale, source: "Talk to sales (pricing)" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      trackLead();
      setState("done");
    } catch {
      setState("failed");
    }
  }

  const input = (
    field: "name" | "email" | "company",
    extra: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <Row id={`sales-${field}`} label={form[field].label} error={errors[field]}>
      <input
        id={`sales-${field}`}
        name={field}
        className={d.field}
        value={values[field]}
        placeholder={form[field].placeholder}
        maxLength={120}
        onChange={(e) => set(field, e.target.value)}
        aria-required
        aria-invalid={!!errors[field]}
        aria-describedby={errors[field] ? `sales-${field}-error` : undefined}
        {...extra}
      />
    </Row>
  );

  return (
    <m.div
      ref={card}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sales-title"
      className={s.card}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: reduce ? 0.01 : 0.22, ease: EASE }}
    >
      {state === "done" ? (
        <div className={s.done} role="status">
          <h2 id="sales-title">{copy.doneTitle}</h2>
          <p>{copy.doneBody}</p>
        </div>
      ) : (
        <form className={s.form} onSubmit={submit} noValidate>
          <h2 id="sales-title">{copy.title}</h2>
          <div className={s.fields}>
            {input("name", { type: "text", autoComplete: "name" })}
            {input("company", { type: "text", autoComplete: "organization" })}
            {input("email", { type: "email", inputMode: "email", autoComplete: "email" })}
          </div>
          <Consent
            id="sales-consent"
            copy={{ ...copy, end: "." }}
            checked={values.consent}
            onChange={(checked) => set("consent", checked)}
            error={errors.consent}
          />
          <Button type="submit" disabled={state === "sending"}>
            {state === "sending" ? form.submitting : copy.submit}
          </Button>
          {state === "failed" && (
            <p role="alert" className={d.error}>
              {form.errorGeneric}
            </p>
          )}
        </form>
      )}

      <button type="button" className={s.close} onClick={onClose} aria-label={form.close}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </m.div>
  );
}
