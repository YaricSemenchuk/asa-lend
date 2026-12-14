"use client";

import type { pricing } from "@/content/pricing";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { useSales } from "./SalesProvider";

export function SalesBanner({ copy }: { copy: typeof pricing.banner }) {
  const talk = useSales();

  return (
    <Banner title={copy.title}>
      <Button variant="light" onClick={talk}>
        {copy.cta}
      </Button>
    </Banner>
  );
}
