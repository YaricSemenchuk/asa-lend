import { useId } from "react";
import type { ReactNode } from "react";
import s from "./Banner.module.css";

/** The blue call between two sections; `children` is its button. */
export function Banner({
  title,
  text,
  children,
}: {
  /** `\n` is the line break of the phone layout. */
  title: string;
  text?: string;
  children: ReactNode;
}) {
  const id = useId();

  return (
    <section className={s.banner} aria-labelledby={id}>
      <div>
        <h2 className="h-section" id={id}>
          {title}
        </h2>
        {text && <p>{text}</p>}
      </div>
      {children}
    </section>
  );
}
