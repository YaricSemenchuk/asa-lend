"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/components/motion/variants";

/**
 * template.tsx remounts on every navigation, which is what gives us the
 * enter half of a route transition for free.
 *
 * The exit half is deliberately absent: the App Router does not keep the
 * outgoing tree around, and the FrozenRouter workarounds that fake it break
 * on every Next minor. Local exits that matter — the hero headline swapping
 * language — are done with AnimatePresence inside the component that owns
 * them, where it works properly.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <m.div
      // the same start either way: the server cannot know the preference, and a
      // shift it has already written into the page must be animated back to 0
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.24, ease: EASE }}
    >
      {children}
    </m.div>
  );
}
