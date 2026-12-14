"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Content } from "@/content";
import { vars } from "@/lib/vars";
import {
  BulkPicture,
  ExperimentPicture,
  LaunchPicture,
  RankPicture,
  RolesPicture,
} from "./art/BentoPictures";
import ui from "./art/BentoUi.module.css";
import s from "./Bento.module.css";

/**
 * In the order of the copy. `width` is the Figma width of the picture, `left`
 * and `frame` the x and width of its window, `phone` the scale on a phone.
 */
const CARDS = [
  { area: s.launch, width: 476, left: 39, frame: 399, phone: 0.779, picture: <LaunchPicture /> },
  { area: s.rank, width: 692, left: 93, frame: 506, phone: 0.779, picture: <RankPicture /> },
  { area: s.roles, width: 692, left: 26, frame: 640, phone: 0.779, picture: <RolesPicture /> },
  { area: s.experiment, width: 476, left: 48, frame: 380, phone: 0.816, picture: <ExperimentPicture /> },
  { area: s.bulk, width: 692, left: 26, frame: 640, phone: 0.779, picture: <BulkPicture /> },
];

const PICTURE_HEIGHT = 340;
/** On a phone a window is centred, or starts here and runs off the right edge. */
const PHONE_INSET = 24;

export function Bento({ copy }: { copy: Content["bento"] }) {
  const titleId = useId();
  // touch has no hover: a tap switches a card on, the next tap moves it
  const [tapped, setTapped] = useState<number | null>(null);

  return (
    <section className="wrap sec" id="product" aria-labelledby={titleId}>
      <h2 className="h-section" id={titleId}>
        {copy.title}
      </h2>
      <ul className={s.grid}>
        {copy.items.map((item, i) => (
          <Card
            key={item.title}
            {...CARDS[i]}
            item={item}
            tapped={tapped === i}
            onTap={() => setTapped(tapped === i ? null : i)}
          />
        ))}
      </ul>
    </section>
  );
}

function Card({
  area,
  width,
  left,
  frame,
  phone,
  picture,
  item,
  tapped,
  onTap,
}: {
  area: string;
  width: number;
  left: number;
  frame: number;
  phone: number;
  picture: ReactNode;
  item: Content["bento"]["items"][number];
  tapped: boolean;
  onTap: () => void;
}) {
  const pic = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const on = hovered || tapped;

  /* the picture is drawn at its Figma size and scaled into the card */
  useEffect(() => {
    const el = pic.current;
    if (!el) return;
    const fit = () => {
      const small = window.innerWidth <= 767;
      const k = small ? phone : el.clientWidth / width;
      const start = Math.max(PHONE_INSET, (el.clientWidth - frame * k) / 2);
      const tx = small ? start - left * k : 0;
      const ty = small ? PHONE_INSET - 32 * k : (el.clientHeight - PICTURE_HEIGHT * k) / 2;
      el.style.setProperty("--k", k.toFixed(4));
      el.style.setProperty("--tx", `${tx.toFixed(2)}px`);
      el.style.setProperty("--ty", `${ty.toFixed(2)}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, left, frame, phone]);

  return (
    <li
      className={`${s.card} ${area} ${on ? s.on : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && onTap()}
    >
      <div ref={pic} className={s.pic} role="img" aria-label={item.alt} style={vars({ "--w": width })}>
        <div className={`${ui.canvas} ${on ? ui.on : ""}`} style={{ width }} aria-hidden="true">
          {picture}
        </div>
      </div>
      <div className={s.copy}>
        <h3 className="h-card">{item.title}</h3>
        <p className="text">{item.body}</p>
      </div>
    </li>
  );
}
