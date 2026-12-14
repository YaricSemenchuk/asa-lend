"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Content } from "@/content";
import type { pricing } from "@/content/pricing";
import { trackCta } from "@/lib/analytics";
import { SalesDialog } from "./SalesDialog";

const SalesContext = createContext<() => void>(() => {});

/** Opens "Schedule a call with us". */
export function useSales() {
  return useContext(SalesContext);
}

/** One dialog for every "Talk to sales" on the page. */
export function SalesProvider({
  copy,
  form,
  locale,
  children,
}: {
  copy: typeof pricing.sales & { submit: string };
  /** The labels and messages of the demo form, which the dialog repeats. */
  form: Content["demo"];
  locale: string;
  children: ReactNode;
}) {
  const [isOpen, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const open = useCallback(() => {
    trackCta("demo_request", "pricing");
    setOpen(true);
  }, []);

  return (
    <SalesContext.Provider value={open}>
      {children}
      <SalesDialog copy={copy} form={form} locale={locale} open={isOpen} onClose={close} />
    </SalesContext.Provider>
  );
}
