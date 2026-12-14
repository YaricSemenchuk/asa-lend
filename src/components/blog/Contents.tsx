"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { SideNav } from "@/components/ui/SideNav";

/** A part is being read once its heading is this close to the top. */
const LINE = 140;

/** "On this page": follows the reader down the article. */
export function Contents({
  label,
  items,
}: {
  label: string;
  items: { href: string; title: string }[];
}) {
  const { scrollY } = useScroll();
  const [current, setCurrent] = useState(items[0]?.href);

  const follow = useCallback(() => {
    const passed = items.filter(({ href }) => {
      const heading = document.getElementById(href.slice(1));
      return heading && heading.getBoundingClientRect().top <= LINE;
    });
    setCurrent((passed[passed.length - 1] ?? items[0])?.href);
  }, [items]);

  useMotionValueEvent(scrollY, "change", follow);
  useEffect(follow, [follow]);

  return <SideNav label={label} items={items} current={current} />;
}
