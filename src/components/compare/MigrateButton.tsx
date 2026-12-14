"use client";

import { Button } from "@/components/ui/Button";
import { useWaitlist } from "@/components/waitlist/WaitlistProvider";
import { compare } from "@/content/compare";

/** Accounts are opened on request, so moving over starts with the same form. */
export function MigrateButton() {
  return <Button onClick={useWaitlist().open}>{compare.migrateNow}</Button>;
}
