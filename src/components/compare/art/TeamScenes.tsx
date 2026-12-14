"use client";

import type { ReactNode } from "react";
import type { ScenesProps } from "@/components/sections/Funnel";
import { vars } from "@/lib/vars";
import s from "./TeamScenes.module.css";

/** The four product pictures of "What Promobile does for your team". */
export function TeamScenes({ active, live, labels }: ScenesProps) {
  return (
    <div
      className={`${s.plate} ${live ? s.live : ""}`}
      role="img"
      aria-label={labels[active]}
    >
      {SCENES.map(({ top, title, note, Body }, i) => (
        <div
          key={title}
          className={`${s.window} ${i === active ? s.isOn : ""}`}
          style={vars({ "--top": top })}
          aria-hidden="true"
        >
          <div className={s.bar}>
            <img src="/icons/compare/lights.svg" alt="" />
          </div>
          <div className={s.body}>
            <div>
              <b>{title}</b>
              <small>{note}</small>
            </div>
            <Body />
          </div>
        </div>
      ))}
    </div>
  );
}

/** The scene's parts come up one after another. */
const order = (i: number) => vars({ "--i": i });

/** A white card with a title, a grey line and something at its right edge. */
function Card({
  i,
  title,
  note,
  before,
  after,
}: {
  i: number;
  title: string;
  note: string;
  before?: ReactNode;
  after: ReactNode;
}) {
  return (
    <div className={`${s.card} ${s.part}`} style={order(i)}>
      {before}
      <div>
        <b>{title}</b>
        <small>{note}</small>
      </div>
      {after}
    </div>
  );
}

const RULES = [
  { title: "Protect high CPA", note: "Average CPA above $45 in 7 days" },
  { title: "Trim keywords", note: "Pause keywords above $4.20 CPA" },
  { title: "Keep best variant", note: "Variant with 100+ installs wins" },
];

const Automation = () =>
  RULES.map((rule, i) => (
    <Card
      key={rule.title}
      i={i}
      {...rule}
      after={<img src="/icons/compare/toggle.svg" alt="" className={s.toggle} />}
    />
  ));

const KEYWORDS = [
  { name: "habit tracker", revenue: "$840", roas: "2.47x" },
  { name: "daily planner", revenue: "$720", roas: "1.44x" },
  { name: "focus timer", revenue: "$500", roas: "0.82x", low: true },
];

const Keywords = () => (
  <>
    <small className={s.row}>
      Keyword <span>Revenue</span> <span>ROAS</span>
    </small>
    {KEYWORDS.map(({ name, revenue, roas, low }, i) => (
      <div key={name} className={`${s.row} ${s.keyword} ${s.part}`} style={order(i)}>
        <b>{name}</b>
        <span>{revenue}</span>
        <span className={`${s.tag} ${low ? s.low : s.high}`}>{roas}</span>
      </div>
    ))}
  </>
);

const APPS = [
  { title: "Pixel Fox Games", note: "US, GB, DE" },
  { title: "Nordic Apps", note: "FR, GB, AS" },
  { title: "AppMasters", note: "AU, US, JP" },
];

const Apps = () =>
  APPS.map((app, i) => (
    <Card
      key={app.title}
      i={i}
      {...app}
      before={<b className={s.avatar}>{app.title[0]}</b>}
      after={<span className={s.tag}>Active</span>}
    />
  ));

const STATS = [
  { label: "Organic rank", value: "#3" },
  { label: "Paid bid", value: "$0.91" },
];

const PaidAndOrganic = () => (
  <>
    <div className={s.stats}>
      {STATS.map(({ label, value }, i) => (
        <div key={label} className={s.part} style={order(i)}>
          <small>{label}</small>
          <b>{value}</b>
        </div>
      ))}
    </div>
    <div className={`${s.chart} ${s.part}`} style={order(2)}>
      <img src="/icons/compare/chart-paid.svg" alt="" className={s.paid} />
      <img src="/icons/compare/chart-organic.svg" alt="" className={s.organic} />
    </div>
  </>
);

/** `top` is where the window stands on the 576 x 498 plate. */
const SCENES = [
  { top: 40, title: "Bid automation", note: "3 rules running", Body: Automation },
  { top: 58, title: "Keywords", note: "Revenue per keyword, last 7 days", Body: Keywords },
  { top: 46, title: "Apps", note: "3 apps, 3 accounts", Body: Apps },
  { top: 53, title: "Paid and organic", note: "Last 7 days", Body: PaidAndOrganic },
];
