"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const LABEL: Record<Locale, string> = { en: "EN", ru: "RU", uk: "UA" };

export function LangSwitch({ groupLabel }: { groupLabel: string }) {
  const active = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function pick(next: Locale) {
    if (next === active) return;
    startTransition(() => {
      router.replace(pathname, { locale: next, scroll: false });
    });
  }

  // nothing to switch between while only one language is live
  if (routing.locales.length < 2) return null;

  return (
    <div
      role="group"
      aria-label={groupLabel}
      aria-busy={pending}
      className="flex gap-4"
    >
      {routing.locales.map((l) => {
        const on = l === active;
        return (
          <button
            key={l}
            type="button"
            onClick={() => pick(l)}
            aria-pressed={on}
            lang={l}
            className={
              "cursor-pointer font-semibold transition-colors duration-300 " +
              (on
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-accent)]")
            }
          >
            {LABEL[l]}
          </button>
        );
      })}
    </div>
  );
}
