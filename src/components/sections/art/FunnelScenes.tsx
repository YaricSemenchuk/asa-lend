"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Num } from "@/components/motion/Num";
import { vars } from "@/lib/vars";
import s from "./FunnelScenes.module.css";

const STAGE_WIDTH = 576;

/** The three product pictures of the funnel block, stacked and cross-faded. */
export function FunnelScenes({
  active,
  live,
  labels,
}: {
  active: number;
  /** False while the block is off screen: the scenes wait for the visitor. */
  live: boolean;
  labels: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const phone = window.innerWidth <= 767;
      const scale = (el.clientWidth / STAGE_WIDTH) * (phone ? 0.8 : 1);
      el.style.setProperty("--s", scale.toFixed(4));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${s.pic} ${live ? s.live : ""}`}
      role="img"
      aria-label={labels[active]}
    >
      {[FunnelScene, CohortScene, RuleScene].map((Scene, i) => (
        <div key={i} className={`${s.sc} ${i === active ? s.isOn : ""}`} aria-hidden="true">
          <Scene run={live && i === active} />
        </div>
      ))}
    </div>
  );
}

/** A floating app window: frame, title bar with the traffic lights, body. */
function Window({
  box,
  bar,
  className = "",
  children,
}: {
  box: CSSProperties;
  /** Height of the title bar, which is where the body starts. */
  bar: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${s.gl} ${className}`} style={box}>
      <div className={s.glBar}>
        <span className={s.tl}>
          <i />
          <i />
          <i />
        </span>
      </div>
      <div style={{ position: "absolute", inset: `${bar}px 0 0` }}>{children}</div>
    </div>
  );
}

/* --- 1. impressions to revenue ------------------------------------------ */

const FUNNEL = [
  { label: "Impressions", top: 42.2, width: "100%", value: 214, suffix: "K" },
  { label: "Taps", top: 70.8, width: "78.2%", value: 9860, rate: 4.6 },
  { label: "Installs", top: 98.4, width: "56.1%", value: 2480, rate: 25 },
  { label: "Trials", top: 125.9, width: "36.2%", value: 620, rate: 25 },
  { label: "Paid", top: 153.4, width: "19.9%", value: 186, rate: 30 },
];

const TILES = [
  { label: "Spend", left: 16.7, value: 1123, prefix: "$" },
  { label: "Revenue, 30 days", left: 173, value: 3940, prefix: "$" },
  { label: "ROAS", left: 329.4, value: 3.5, decimals: 1, suffix: "×", hl: true },
];

function FunnelScene({ run }: { run: boolean }) {
  return (
    <div className={`${s.stg} ${s.fn}`}>
      <Window box={{ left: 40, top: 70, width: 496, height: 296 }} bar={25.01}>
        <span className={`${s.a} ${s.ttl}`} style={{ left: 16.7, top: 13.9 }}>
          Funnel, last 30 days
        </span>

        {FUNNEL.map((row, i) => (
          <div
            key={row.label}
            className={s.fr}
            style={vars({ top: row.top, "--w": row.width, "--i": i })}
          >
            <span className={s.fl}>{row.label}</span>
            <span className={s.fb}>
              <i />
            </span>
            <Num
              className={s.fv}
              run={run}
              delay={500 + i * 220}
              to={row.value}
              suffix={row.suffix}
            />
            {row.rate !== undefined && (
              <Num
                className={s.fp}
                run={run}
                delay={500 + i * 220}
                to={row.rate}
                decimals={Number.isInteger(row.rate) ? 0 : 1}
                suffix="%"
              />
            )}
          </div>
        ))}

        {TILES.map((tile, j) => (
          <div
            key={tile.label}
            className={`${s.kt} ${tile.hl ? s.hl : ""}`}
            style={vars({ left: tile.left, "--j": j })}
          >
            <span>{tile.label}</span>
            <b>
              <Num
                run={run}
                delay={1800 + j * 180}
                to={tile.value}
                decimals={tile.decimals}
                prefix={tile.prefix}
                suffix={tile.suffix}
              />
            </b>
          </div>
        ))}
      </Window>
    </div>
  );
}

/* --- 2. revenue cohorts -------------------------------------------------- */

const DAYS = ["D1", "D3", "D7", "D14", "D30", "D60", "D90", "D180", "D370"];

const HEAT = {
  a: "var(--accent-soft)",
  b: "var(--blue-500-16)",
  c: "var(--blue-500-24)",
} as const;

/** One letter of `heat` per cell. Cells past the end have not happened yet. */
const COHORTS = [
  {
    label: "All cohorts",
    cells: ["0.04", "0.09", "0.18", "0.31", "0.52", "0.77", "0.98", "1.46", "1.92"],
    heat: "babab" + "bbcc",
  },
  {
    label: "Dec 2025",
    cells: ["0.04", "0.08", "0.17", "0.29", "0.49", "0.73", "0.95", "1.41", "1.88"],
    heat: "babbb" + "bbcc",
  },
  {
    label: "Mar 2026",
    cells: ["0.05", "0.10", "0.19", "0.33", "0.55", "0.81", "1.02", "1.52"],
    heat: "aabab" + "bbc",
  },
  {
    label: "Jun 2026",
    cells: ["0.04", "0.09", "0.18", "0.30", "0.51", "0.76", "0.97"],
    heat: "babbb" + "bb",
  },
];

function CohortScene() {
  const at = (col: number, row: number) => ({
    left: 110 + col * 41,
    top: 55.5 + row * 30.77,
    "--col": col,
    "--row": row,
  });
  const label = (row: number) => ({ ...at(0, row), left: 18.5 });

  return (
    <div className={`${s.stg} ${s.ch} ${s.ch2} ${s.ch9}`}>
      <Window box={{ left: 40, top: 90, width: 496, height: 255 }} bar={27.7}>
        <span className={`${s.a} ${s.ttl}`} style={{ left: 18.5, top: 21.8 }}>
          Revenue cohorts
        </span>
        <span className={s.sel}>
          <span>ROAS</span>
          <i />
        </span>

        <span className={`${s.rl} ${s.mut}`} style={vars(label(0))}>
          Installed
        </span>
        {DAYS.map((day, col) => (
          <span
            key={day}
            className={`${s.co} ${s.h}`}
            style={vars({
              ...at(col, 0),
              ...(day === "D370" && { color: "var(--text-accent)", fontWeight: 600 }),
            })}
          >
            {day}
          </span>
        ))}

        {COHORTS.map((cohort, i) => (
          <div key={cohort.label}>
            <span className={`${s.rl} ${i === 0 ? s.sb : ""}`} style={vars(label(i + 1))}>
              {cohort.label}
            </span>
            {DAYS.map((day, col) => {
              const heat = cohort.heat[col] as keyof typeof HEAT | undefined;
              return heat ? (
                <span
                  key={day}
                  className={`${s.co} ${i === 0 ? s.r0 : ""}`}
                  style={vars({ ...at(col, i + 1), "--bg": HEAT[heat] })}
                >
                  {cohort.cells[col]}
                </span>
              ) : (
                <span
                  key={day}
                  className={`${s.co} ${s.e}`}
                  style={vars(at(col, i + 1))}
                />
              );
            })}
          </div>
        ))}
      </Window>
    </div>
  );
}

/* --- 3. a rule and what it did ------------------------------------------ */

const FIELD = { height: 15.6, borderRadius: 5 };

const KEYWORDS = [
  { name: "habit tracker", cpa: "$19.40", bid: 1.2 },
  { name: "habit streak", cpa: "$27.10", bid: 1.4, next: 1.29 },
  { name: "daily planner", cpa: "$24.80", bid: 0.95, next: 0.87 },
  { name: "mood journal", cpa: "$26.30", bid: 1.1, next: 1.01 },
];

function RuleScene({ run }: { run: boolean }) {
  return (
    <div className={s.stg}>
      <Window
        className={s.ru}
        box={{ left: 40, top: 32, width: 306, height: 319.6 }}
        bar={23}
      >
        <span className={`${s.a} ${s.ttl}`} style={{ left: 15.4, top: 17.4 }}>
          Automation rule
        </span>
        <span
          className={`${s.chp} ${s.ev}`}
          style={{ left: 199.9, top: 12.8, width: 73.6, height: 22.2, borderRadius: 7 }}
        >
          Every 15 min
        </span>

        <div className={s.box} style={{ left: 15.4, top: 42.6, width: 273.5, height: 104.3 }}>
          <span
            className={`${s.chp} ${s.sm}`}
            style={{ left: 10.9, top: 10.9, width: 19.8, ...FIELD }}
          >
            If
          </span>
          <span className={`${s.a} ${s.mut}`} style={{ left: 34.9, top: 11.7 }}>
            Condition
          </span>
          <span className={s.fld} style={{ left: 10.9, top: 32.8, width: 251.7 }}>
            Average CPA (Tap)
          </span>
          <span className={s.fld} style={{ left: 10.9, top: 66.3, width: 100.3 }}>
            At least
          </span>
          <span className={`${s.fld} ${s.nc}`} style={{ left: 116.3, top: 66.3, width: 41 }}>
            24
          </span>
          <span className={s.fld} style={{ left: 162.4, top: 66.3, width: 100.3 }}>
            Last 14 days
          </span>
        </div>

        <div className={s.conn} />

        <div className={s.box} style={{ left: 15.4, top: 175.1, width: 273.5, height: 104.3 }}>
          <span
            className={`${s.chp} ${s.solid} ${s.sm}`}
            style={{ left: 10.9, top: 10.9, width: 35.8, ...FIELD }}
          >
            Then
          </span>
          <span className={`${s.a} ${s.mut}`} style={{ left: 50.9, top: 11.7 }}>
            Action
          </span>
          <span className={s.fld} style={{ left: 10.9, top: 32.8, width: 251.7 }}>
            Decrease bid
          </span>
          <span className={s.fld} style={{ left: 10.9, top: 66.3, width: 251.7 }}>
            by 8%
          </span>
        </div>
      </Window>

      <Window
        className={s.ru2}
        box={{ left: 286, top: 213.5, width: 250, height: 189.2, borderRadius: 16 }}
        bar={21}
      >
        <span className={`${s.a} ${s.mut} ${s.sb}`} style={{ left: 14, top: 11.7 }}>
          Keywords
        </span>
        <span
          className={`${s.a} ${s.mut} ${s.sb}`}
          style={{ left: 126, top: 11.7, width: 38, textAlign: "right" }}
        >
          CPA
        </span>
        <span className={`${s.a} ${s.mut} ${s.sb}`} style={{ right: 15.6, top: 11.7 }}>
          Bid
        </span>

        {KEYWORDS.map((k, i) => {
          // the first keyword is inside the limit, the cascade starts after it
          const step = vars({ "--i": Math.max(0, i - 1) });
          return (
            <div
              key={k.name}
              className={`${s.kr} ${s.row}`}
              style={vars({ top: 29.7 + i * 20, "--i": i })}
            >
              <span className={s.n}>{k.name}</span>
              <span className={`${s.cp} ${k.next ? s.hot : ""}`} style={step}>
                {k.cpa}
              </span>
              <span className={s.bd}>
                {k.next ? (
                  <>
                    <span className={s.old} style={step}>
                      ${k.bid.toFixed(2)}
                    </span>
                    <Num
                      className={s.nw}
                      style={step}
                      run={run}
                      delay={2500 + (i - 1) * 200}
                      from={k.bid}
                      to={k.next}
                      decimals={2}
                      prefix="$"
                    />
                  </>
                ) : (
                  <span className={s.sb}>${k.bid.toFixed(2)}</span>
                )}
              </span>
            </div>
          );
        })}

        <div className={s.note}>
          <span className={`${s.a} ${s.ac} ${s.sb}`} style={{ left: 20, top: 6 }}>
            Rule updated 3 bids
          </span>
          <span className={`${s.a} ${s.mut}`} style={{ left: 20, top: 19 }}>
            Applied today, 03:00
          </span>
        </div>
      </Window>
    </div>
  );
}
