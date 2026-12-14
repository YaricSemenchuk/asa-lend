import s from "./Demo.module.css";

const icon = (name: string) => `/icons/demo/${name}.svg`;

/** Left menu of the picture: file, top. The last two dissolve with the screen. */
const NAV = [
  ["nav-home", 63.61],
  ["nav-apps", 98],
  ["nav-list", 147],
  ["nav-play", 181.39],
  ["nav-automations", 215.77],
  ["nav-chart", 264.77],
  ["nav-bars", 299.16],
  ["nav-pulse", 348.16],
] as const;

/**
 * The product picture next to the form. Drawn in the pixels of the 1440 frame
 * and scaled as a whole: 1280 and the phone show the same picture smaller.
 * It stays in English in every language, like the other product pictures.
 */
export function DemoPreview({ alt }: { alt: string }) {
  return (
    <svg className={s.preview} viewBox="0 0 490 394.3" role="img" aria-label={alt}>
      <defs>
        <linearGradient id="demo-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".78" stopColor="#f7f8fa" stopOpacity=".92" />
          <stop offset="1" stopColor="#f7f8fa" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="demo-sidebar" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".7" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="490" height="394.3" rx="20.63" fill="url(#demo-screen)" />

      <rect x="10.32" y="10.32" width="55.02" height="373.66" rx="17.19" fill="url(#demo-sidebar)" />
      <image href={icon("logo")} x="28.74" y="26.65" width="18.16" height="22.35" />
      <rect x="24.07" y="210.61" width="27.51" height="27.51" rx="8.6" fill="var(--accent-soft)" />
      <rect x="10.32" y="215.77" width="2.58" height="17.19" rx="1.29" fill="var(--accent-solid)" />
      {NAV.map(([name, y]) => (
        <image key={name} href={icon(name)} x="29.23" y={y} width="17.19" height="17.19" />
      ))}
      <g fill="var(--bg-surface-muted)">
        <rect x="24.07" y="130.67" width="27.51" height=".86" />
        <rect x="24.07" y="248.44" width="27.51" height=".86" />
        <rect x="24.07" y="331.82" width="27.51" height=".86" opacity=".38" />
      </g>

      <rect x="72.21" y="10.32" width="407.47" height="51.58" rx="17.19" fill="var(--bg-page)" />
      <rect x="86.39" y="21.06" width="152.85" height="30.09" rx="9.89" fill="none" stroke="var(--border-subtle)" strokeWidth=".86" />
      <text x="96.28" y="40.07" fontSize="11.175">
        1 connected account
      </text>
      <image href={icon("select-chevron")} x="217.32" y="30.09" width="12.04" height="12.04" />
      <image href={icon("avatar")} x="434.98" y="20.63" width="30.95" height="30.95" />

      <rect x="72.21" y="68.77" width="407.47" height="252.74" rx="17.19" fill="var(--bg-page)" />
      <text x="92.84" y="102.64" fontSize="17.193" letterSpacing="-.172" className={s.strong}>
        New rule
      </text>
      <text x="92.84" y="137.75" fontSize="13.754">
        If CPA rises above <tspan className={s.value}>$24</tspan>, decrease bid by{" "}
        <tspan className={s.value}>8%</tspan>
      </text>

      <Slider y={159.55} label="Floor" value="$0.80" fill={73.24} />
      <Slider y={215.43} label="Ceiling" value="$2.50" fill={228.88} />

      <rect x="292.28" y="273.02" width="70.5" height="30.95" rx="10.32" fill="var(--button-secondary-bg)" />
      <text x="327.53" y="292.6" fontSize="12.035" textAnchor="middle" className={s.strong}>
        Cancel
      </text>
      <rect x="369.65" y="273.02" width="89.4" height="30.95" rx="10.32" fill="var(--button-primary-bg)" />
      <text x="414.35" y="292.6" fontSize="12.035" textAnchor="middle" className={s.strong} fill="var(--button-primary-text)">
        Switch on
      </text>

      <Cursor who="marketing" x={261.33} y={20.63} width={144.9}>
        Marketing manager
      </Cursor>
      <Cursor who="growth" x={381.68} y={82.53} width={126.9}>
        Growth manager
      </Cursor>
      <Cursor who="ours" x={249.87} y={139.84} width={53.1}>
        Sales
      </Cursor>
      <Cursor who="sales" x={447.02} y={286.55} width={53.1}>
        Sales
      </Cursor>
    </svg>
  );
}

/** `y` is the top of the label; the track runs 30 below it. */
function Slider({ y, label, value, fill }: { y: number; label: string; value: string; fill: number }) {
  return (
    <>
      <text x="92.84" y={y + 11.67} fontSize="12.035">
        {label}
      </text>
      <text x="459.05" y={y + 11.67} fontSize="12.035" textAnchor="end">
        {value}
      </text>
      <rect x="92.84" y={y + 30.09} width="366.21" height="3.44" rx="1.72" fill="var(--bg-surface-muted)" />
      <rect x="92.84" y={y + 30.09} width={fill} height="3.44" rx="1.72" fill="var(--accent-solid)" />
      {/* the file carries the shadow, hence the extra margin around the knob */}
      <image href={icon("handle")} x={92.84 + fill - 12.03} y={y + 20.63} width="24.07" height="24.07" />
    </>
  );
}

function Cursor({
  who,
  x,
  y,
  width,
  children,
}: {
  who: "marketing" | "growth" | "ours" | "sales";
  x: number;
  y: number;
  width: number;
  children: string;
}) {
  return (
    <g className={s[who]}>
      <image href={icon(`pointer-${who}`)} x={x} y={y} width="15.3" height="21.15" />
      <rect x={x + 11.7} y={y + 17.1} width={width} height="25.2" rx="9" />
      <text x={x + 11.7 + width / 2} y={y + 34} fontSize="12.6" textAnchor="middle" className={s.strong}>
        {children}
      </text>
    </g>
  );
}
