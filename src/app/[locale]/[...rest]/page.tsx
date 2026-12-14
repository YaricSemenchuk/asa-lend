import { notFound } from "next/navigation";

import { notFoundMetadata } from "@/lib/metadata";

// nothing to keep: the addresses that end up here are made up by bots
export const dynamic = "force-dynamic";

// the browser takes the title from here and not from not-found.tsx
export const metadata = notFoundMetadata;

/** Any address without a page, so that it gets not-found.tsx and not Next's own. */
export default function Unknown() {
  notFound();
}
