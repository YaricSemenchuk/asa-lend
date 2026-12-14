import type { Content } from "@/content";
import { links } from "@/lib/links";
import s from "./Demo.module.css";

/** The agreement to the privacy policy under a form; `id` is the checkbox's. */
export function Consent({
  id,
  copy,
  checked,
  onChange,
  error,
}: {
  id: string;
  copy: Content["demo"];
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}) {
  return (
    <div className={s.consent}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-required
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <label htmlFor={id}>
        {copy.consent}{" "}
        {/* a new tab, so a half-filled form survives */}
        <a href={links.privacy} target="_blank" rel="noopener">
          {copy.privacy}
        </a>
      </label>
      {error && (
        <p id={`${id}-error`} className={s.error}>
          {error}
        </p>
      )}
    </div>
  );
}
