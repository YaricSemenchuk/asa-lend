"use client";

import { useCallback, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Content } from "@/content";
import { Button } from "@/components/ui/Button";
import { trackDemoFormStart, trackLead } from "@/lib/analytics";
import { links } from "@/lib/links";
import { Select } from "./Select";
import { SentToast } from "./SentToast";
import s from "./Demo.module.css";

const EMAIL = /^[^@\s]+@[^@\s.]+\.[^@\s]+$/;

const EMPTY = {
  name: "",
  email: "",
  company: "",
  role: "",
  category: "",
  /** Empty means the first option, shown muted until somebody picks one. */
  spend: "",
  consent: false,
};

type Values = typeof EMPTY;
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

export function DemoForm({ copy, locale }: { copy: Content["demo"]; locale: string }) {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);
  const closeToast = useCallback(() => setSent(false), []);
  const started = useRef(false);

  function set<F extends Field>(field: F, value: Values[F]) {
    if (!started.current) {
      started.current = true;
      trackDemoFormStart();
    }
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const found: Errors = {};
    for (const field of ["name", "email", "company", "role", "category"] as const) {
      if (!values[field].trim()) found[field] = copy.errorRequired;
    }
    if (!found.email && !EMAIL.test(values.email.trim())) found.email = copy.errorEmail;
    if (!values.consent) found.consent = copy.errorRequired;
    return found;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;

    const found = validate();
    setErrors(found);
    setFailed(false);
    const first = (Object.keys(EMPTY) as Field[]).find((field) => found[field]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`#demo-${first}`)?.focus();
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...values,
          spend: values.spend || copy.spend.options[0],
          locale,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      trackLead();
      setValues(EMPTY);
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  const input = (
    field: "name" | "email" | "company",
    extra: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <Row id={`demo-${field}`} label={copy[field].label} error={errors[field]}>
      <input
        id={`demo-${field}`}
        name={field}
        className={s.field}
        value={values[field]}
        placeholder={copy[field].placeholder}
        maxLength={254}
        onChange={(e) => set(field, e.target.value)}
        aria-required
        aria-invalid={!!errors[field]}
        aria-describedby={errors[field] ? `demo-${field}-error` : undefined}
        {...extra}
      />
    </Row>
  );

  const select = (field: "role" | "category") => (
    <Row id={`demo-${field}`} label={copy[field].label} error={errors[field]}>
      <Select
        id={`demo-${field}`}
        labelId={`demo-${field}-label`}
        value={values[field]}
        placeholder={copy[field].placeholder}
        options={copy[field].options}
        onChange={(value) => set(field, value)}
        invalid={!!errors[field]}
        describedBy={errors[field] ? `demo-${field}-error` : undefined}
      />
    </Row>
  );

  return (
    <>
      <form ref={form} className={s.form} onSubmit={submit} noValidate>
        {input("name", { type: "text", autoComplete: "name" })}
        {input("email", { type: "email", inputMode: "email", autoComplete: "email" })}
        {input("company", { type: "text", autoComplete: "organization" })}
        {select("role")}
        {select("category")}

        <Row id="demo-spend" label={copy.spend.label}>
          <Select
            id="demo-spend"
            labelId="demo-spend-label"
            value={values.spend || copy.spend.options[0]}
            muted={!values.spend}
            options={copy.spend.options}
            onChange={(value) => set("spend", value)}
          />
        </Row>

        <div className={s.consent}>
          <input
            id="demo-consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-required
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "demo-consent-error" : undefined}
          />
          <label htmlFor="demo-consent">
            {copy.consent}{" "}
            {/* a new tab, so a half-filled form survives */}
            <a href={links.privacy} target="_blank" rel="noopener">
              {copy.privacy}
            </a>
          </label>
          {errors.consent && (
            <p id="demo-consent-error" className={s.error}>
              {errors.consent}
            </p>
          )}
        </div>

        <Button type="submit" disabled={sending}>
          {sending ? copy.submitting : copy.submit}
        </Button>

        {failed && (
          <p role="alert" className={s.error}>
            {copy.errorGeneric}
          </p>
        )}
      </form>

      <SentToast copy={copy} open={sent} onClose={closeToast} />
    </>
  );
}

function Row({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className={s.row}>
      <label id={`${id}-label`} htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={s.error}>
          {error}
        </p>
      )}
    </div>
  );
}
