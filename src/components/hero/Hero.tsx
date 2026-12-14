"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useLocale } from "next-intl";
import type { Content } from "@/content";
import { Button } from "@/components/ui/Button";
import { EASE } from "@/components/motion/variants";
import { trackCta } from "@/lib/analytics";
import { links } from "@/lib/links";
import { useWaitlist } from "@/components/waitlist/WaitlistProvider";
import { DashboardLoop } from "./DashboardLoop";
import s from "./Hero.module.css";

export function Hero({ copy }: { copy: Content["hero"] }) {
  const locale = useLocale();
  const waitlist = useWaitlist();
  const reduce = useReducedMotion();

  /**
   * One orchestrated entrance rather than separate delays: the parent owns the
   * timing, every child just says "I'm an item".
   */
  const parent = {
    hidden: {},
    show: {
      transition: {
        delayChildren: reduce ? 0 : 0.12,
        staggerChildren: reduce ? 0 : 0.08,
      },
    },
  };

  // reduced motion only shortens it: the start is rendered on the server, which
  // does not know the preference, so it has to be the same for everyone
  const item = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.01 : 0.5, ease: EASE } },
  };

  return (
    <section className={s.hero} id="top">
      <m.div
        className={`wrap ${s.content}`}
        variants={parent}
        initial="hidden"
        animate="show"
      >
        <div className={s.intro}>
          {/* the headline is the one thing that changes with the language
              switch, so it gets a real exit animation of its own */}
          <AnimatePresence mode="wait" initial={false}>
            <m.h1
              key={locale}
              className={`h-hero ${s.title}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0.01 : 0.32, ease: EASE }}
            >
              {copy.title}
            </m.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={locale}
              className={s.sub}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0.01 : 0.32, delay: 0.04, ease: EASE }}
            >
              {copy.subtitle}
            </m.p>
          </AnimatePresence>

          <m.div variants={item} className={s.buttons}>
            <Button href={links.bookDemo} onClick={() => trackCta("book_demo", "hero")}>
              {copy.primary}
            </Button>
            <Button variant="secondary" onClick={waitlist.open}>
              {copy.secondary}
            </Button>
          </m.div>
        </div>

        <m.div variants={item}>
          <DashboardLoop alt={copy.loopAlt} title={copy.loopCaption} />
        </m.div>
      </m.div>
    </section>
  );
}
