"use client";

import type { Content } from "@/content";
import { Button } from "@/components/ui/Button";
import { trackCta } from "@/lib/analytics";
import { links } from "@/lib/links";
import { useWaitlist } from "@/components/waitlist/WaitlistProvider";
import s from "./Footer.module.css";

/** Shares the footer's background, so it is rendered inside it. */
export function ClosingCta({ copy }: { copy: Content["cta"] }) {
  const waitlist = useWaitlist();

  return (
    <section className={s.cta} id="demo" aria-labelledby="demo-title">
      <h2 id="demo-title">{copy.title}</h2>
      <p className={s.lede}>
        {copy.lede}{" "}
        <a href={links.pricing} className={s.more}>
          {copy.pricing}
        </a>
      </p>
      <div className={s.buttons}>
        <Button href={links.bookDemo} onClick={() => trackCta("book_demo", "cta_banner")}>
          {copy.primary}
        </Button>
        <Button variant="secondary" onClick={waitlist.open}>
          {copy.secondary}
        </Button>
      </div>
    </section>
  );
}
