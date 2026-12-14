import { notFound } from "next/navigation";

// nothing to keep: the addresses that end up here are made up by bots
export const dynamic = "force-dynamic";

/** Any address without a page, so that it gets not-found.tsx and not Next's own. */
export default function Unknown() {
  notFound();
}
