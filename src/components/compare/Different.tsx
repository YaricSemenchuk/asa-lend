import { compare } from "@/content/compare";
import { DIFFERENT_ART } from "./art/DifferentArt";
import s from "./Compare.module.css";

export function Different() {
  const { title, items } = compare.different;

  return (
    <section className={`wrap sec ${s.different}`} aria-labelledby="different-title">
      <h2 className="h-section" id="different-title">
        {title}
      </h2>
      <ul>
        {items.map((item, i) => {
          const Art = DIFFERENT_ART[i];
          return (
            <li key={item.title}>
              <Art />
              <div className={s.about}>
                <h3 className="h-card">{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
