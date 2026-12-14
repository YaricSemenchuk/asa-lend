import s from "./DifferentArt.module.css";

/* The three pictures of "What makes Promobile different". They repeat the text
   next to them, so assistive tech skips them. */

const COHORTS = [
  { month: "Oct", roas: ["0.22", "0.45", "0.93"] },
  { month: "Nov", roas: ["0.24", "0.47"] },
  { month: "Dec", roas: ["0.26"] },
];

function Cohorts() {
  return (
    <div className={s.plate} aria-hidden="true">
      <div className={s.card}>
        <p className={s.top}>
          Revenue cohorts <span>ROAS</span>
        </p>
        <div className={s.grid}>
          <i />
          {["D30", "D90", "D370"].map((day) => (
            <span key={day} className={s.day}>
              {day}
            </span>
          ))}
          {COHORTS.flatMap(({ month, roas }) => [
            <span key={month} className={s.month}>
              {month}
            </span>,
            ...[0, 1, 2].map((i) => (
              <span key={`${month}-${i}`} className={roas[i] ? s.cell : s.empty} data-day={i}>
                {roas[i]}
              </span>
            )),
          ])}
        </div>
      </div>
    </div>
  );
}

const FEATURES = ["CPP tests", "Ramp-Up campaign scaling", "Competitor data", "App Insights for ASO"];

function OnePlan() {
  return (
    <div className={s.plate} aria-hidden="true">
      <div className={s.card}>
        <p className={s.top}>
          One plan <span>Any spend</span>
        </p>
        <ul className={s.features}>
          {FEATURES.map((feature) => (
            <li key={feature}>
              <svg viewBox="0 0 24 24">
                <use href="/icons/pricing.svg#check" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const PEOPLE = [
  { role: "Dedicated account manager", note: "Dedicated" },
  { role: "Kickoff call", note: "Rules and integrations" },
  { role: "Specialist", note: "On Enterprise" },
];

function Service() {
  return (
    <div className={s.plate} aria-hidden="true">
      <ol className={s.people}>
        {PEOPLE.map(({ role, note }, i) => (
          <li key={role}>
            <img src={`/icons/compare/dot${i === 2 ? "-empty" : ""}.svg`} alt="" />
            <b>{role}</b>
            {note}
          </li>
        ))}
      </ol>
    </div>
  );
}

export const DIFFERENT_ART = [Cohorts, OnePlan, Service];
