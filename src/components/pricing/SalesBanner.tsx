"use client";

import type { pricing } from "@/content/pricing";
import { Button } from "@/components/ui/Button";
import { useSales } from "./SalesProvider";
import s from "./Pricing.module.css";

export function SalesBanner({ copy }: { copy: typeof pricing.banner }) {
  const talk = useSales();

  return (
    <section className={s.banner} aria-labelledby="sales-banner-title">
      <h2 className="h-section" id="sales-banner-title">
        {copy.title}
      </h2>
      <Button variant="light" onClick={talk}>
        {copy.cta}
      </Button>
    </section>
  );
}
