import s from "./MigrateArt.module.css";

/** The competitors' logos at the size they have on the 576px plate. */
const LOGOS: Record<string, { src: string; width: number; height: number }> = {
  asapty: { src: "/icons/compare/asapty.svg", width: 180, height: 30 },
  splitmetrics: { src: "/img/compare/splitmetrics.webp", width: 208, height: 41 },
  apptweak: { src: "/icons/compare/apptweak.svg", width: 207.925, height: 38 },
  mobileaction: { src: "/icons/compare/mobileaction.svg", width: 204.3, height: 43.222 },
};

const CHIPS = [s.campaigns, s.keywords, s.bids, s.rules];

/** Campaigns, keywords, bids and rules on their way to Promobile. */
export function MigrateArt({ slug, name, chips }: { slug: string; name: string; chips: string[] }) {
  const logo = LOGOS[slug];

  return (
    <div className={s.plate} role="img" aria-label={`From ${name} to Promobile: ${chips.join(", ")}`}>
      <img src="/icons/compare/glow.svg" alt="" className={s.glow} />
      <span className={`${s.card} ${s.from}`}>
        <img
          src={logo.src}
          alt=""
          style={{
            width: `calc(${logo.width} * var(--px))`,
            height: `calc(${logo.height} * var(--px))`,
          }}
        />
      </span>
      <img src="/icons/compare/arrow-line.svg" alt="" className={s.line} />
      <img src="/icons/compare/arrow-head.svg" alt="" className={s.head} />
      <span className={`${s.card} ${s.to}`}>
        <img src="/icons/compare/mark.svg" alt="" />
        Promobile
      </span>
      {chips.map((chip, i) => (
        <span key={chip} className={`${s.chip} ${CHIPS[i]}`}>
          <img src="/icons/compare/chip-check.svg" alt="" />
          {chip}
        </span>
      ))}
    </div>
  );
}
