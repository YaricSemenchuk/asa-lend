import { links } from "@/lib/links";
import s from "./Demo.module.css";

/** The agreement under a form, ending in the privacy policy; `id` is the checkbox's. */
export function Consent({
  id,
  copy,
  checked,
  onChange,
  error,
}: {
  id: string;
  /** `end` closes the sentence after the link. */
  copy: { consent: string; privacy: string; end?: string };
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
        {copy.end}
      </label>
      {error && (
        <p id={`${id}-error`} className={s.error}>
          {error}
        </p>
      )}
    </div>
  );
}
