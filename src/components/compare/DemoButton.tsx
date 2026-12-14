"use client";

import { Button } from "@/components/ui/Button";
import { compare } from "@/content/compare";
import { trackCta, type CtaLocation } from "@/lib/analytics";
import { links } from "@/lib/links";

/** "Book a demo", counted by the place it stands in. */
export function DemoButton({
  location,
  variant,
  size,
}: {
  location: CtaLocation;
  variant?: "primary" | "secondary" | "light";
  size?: "md" | "sm";
}) {
  return (
    <Button
      href={links.bookDemo}
      variant={variant}
      size={size}
      onClick={() => trackCta("book_demo", location)}
    >
      {compare.bookDemo}
    </Button>
  );
}
