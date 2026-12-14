"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { usePathname } from "@/i18n/navigation";
import type { Content } from "@/content";
import { trackCta } from "@/lib/analytics";
import { links } from "@/lib/links";
import s from "./Nav.module.css";

export function Nav({
  nav,
  dock = true,
}: {
  nav: Content["nav"];
  /** The floating phone menu; a page with one job to do goes without it. */
  dock?: boolean;
}) {
  const { scrollY } = useScroll();
  const header = useRef<HTMLElement>(null);
  const [onDark, setOnDark] = useState(false);
  const pathname = usePathname();

  // Any block marked data-header="dark" flips the header while it is under it.
  const check = useCallback(() => {
    const h = header.current?.offsetHeight ?? 0;
    const bands = document.querySelectorAll<HTMLElement>('[data-header="dark"]');
    setOnDark(
      Array.from(bands).some((band) => {
        const r = band.getBoundingClientRect();
        return r.top < h && r.bottom > h / 2;
      }),
    );
  }, []);

  useMotionValueEvent(scrollY, "change", check);

  useEffect(() => {
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [check]);

  return (
    <>
      <header ref={header} className={`${s.header} ${onDark ? s.onDark : ""}`}>
        <div className="wrap">
          <a href={pathname === "/" ? "#top" : "/"} className={s.logo} aria-label={nav.home}>
            <Logo />
          </a>

          <nav className={s.mid} aria-label={nav.mainLabel}>
            <a href={links.pricing}>{nav.pricing}</a>
            <a href={links.blog}>{nav.blog}</a>
            <a href={links.compare}>{nav.compare}</a>
          </nav>

          <div className={s.end}>
            <Button
              href={links.logIn}
              variant="secondary"
              size="sm"
              className={s.logIn}
              onClick={() => trackCta("login", "header")}
            >
              {nav.logIn}
            </Button>
            <Button
              href={links.bookDemo}
              size="sm"
              onClick={() => trackCta("demo_request", "header")}
            >
              {nav.bookDemo}
            </Button>
          </div>
        </div>
      </header>

      {dock && (
        <nav className={s.dock} aria-label={nav.dockLabel}>
          {[
            { href: links.blog, label: nav.blog },
            { href: links.pricing, label: nav.pricing },
            { href: links.compare, label: nav.compare },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={pathname.startsWith(l.href) ? "page" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
