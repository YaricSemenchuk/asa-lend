import { compare, notPublished, type ComparePage } from "@/content/compare";
import { Link } from "@/i18n/navigation";
import { links } from "@/lib/links";
import s from "./Cost.module.css";

const copy = compare.price;

/** The prices side by side; on the phone every row is a list of the four plans. */
export function Cost({
  price,
  lede = copy.lede,
}: {
  price: ComparePage["price"];
  /** The page's own words above the prices, if it has them. */
  lede?: string;
}) {
  const plans = [...copy.columns, ...price.columns];

  return (
    <section className={`wrap sec ${s.cost}`} id="cost" aria-labelledby="cost-title">
      <div className={s.intro}>
        <h2 className="h-section" id="cost-title">
          {copy.title}
        </h2>
        <p>{lede}</p>
        <Link href={links.pricing}>{copy.link}</Link>
      </div>

      <table className={s.table} aria-labelledby="cost-title">
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">{compare.table.feature}</span>
            </th>
            {plans.map((plan) => (
              <th key={plan} scope="col">
                {plan}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {copy.rows.map(([title, ...ours], row) => (
            <tr key={title}>
              <th scope="row">{title}</th>
              {[...ours, ...price.rows[row]].map((value, i) => (
                <td key={plans[i]}>
                  <span className={s.plan} aria-hidden="true">
                    {plans[i]}
                  </span>
                  <span className={value === notPublished ? s.unknown : undefined}>{value}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p className={s.note}>{copy.note}</p>
    </section>
  );
}
