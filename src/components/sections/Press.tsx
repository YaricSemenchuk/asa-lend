import type { Content } from "@/content";
import { vars } from "@/lib/vars";
import s from "./Strip.module.css";

/** Sizes are the 1440 ones; --h-s and --h-m are the heights at 1280 and on the phone grid. */
const OUTLETS = [
  { name: "AP News", src: "/img/press-ap.png", w: 50, h: 59, small: 19, mobile: 21 },
  { name: "EIN Presswire", src: "/img/press-ein.png", w: 168, h: 39, small: 34, mobile: 24 },
  { name: "Milwaukee Journal Sentinel", src: "/img/press-mjs.png", w: 168, h: 42, small: 36, mobile: 26 },
  { name: "Detroit Free Press", src: "/img/press-dfp.png", w: 168, h: 24, small: 21, mobile: 15 },
];

export function Press({ copy }: { copy: Content["press"] }) {
  return (
    <section className={`${s.strip} ${s.press}`} aria-label={copy.aria}>
      <div className={`wrap ${s.box}`}>
        <p className={s.label}>{copy.label}</p>
        <ul className={s.logos}>
          {OUTLETS.map((o) => (
            <li key={o.name}>
              <img
                src={o.src}
                alt={o.name}
                width={o.w}
                height={o.h}
                loading="lazy"
                style={vars({ "--w": `${o.w}px`, "--h-s": `${o.small}px`, "--h-m": `${o.mobile}px` })}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
