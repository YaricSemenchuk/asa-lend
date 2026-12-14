import { compare } from "@/content/compare";
import { MigrateArt } from "./art/MigrateArt";
import { DemoButton } from "./DemoButton";
import { MigrateButton } from "./MigrateButton";
import s from "./Compare.module.css";

const copy = compare.migrate;

export function Migrate({ slug, name }: { slug: string; name: string }) {
  return (
    <section className={`wrap sec ${s.migrate}`} id="migrate" aria-labelledby="migrate-title">
      <div className={s.intro}>
        <h2 className="h-section" id="migrate-title">
          {copy.title}
        </h2>
        <p>{copy.lede}</p>
      </div>

      <div className={s.columns}>
        <MigrateArt slug={slug} name={name} chips={copy.chips} />
        <ol className={s.steps}>
          {copy.steps.map((step) => (
            <li key={step.title}>
              <h3 className="h-card">{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className={s.start}>
          <MigrateButton />
          <DemoButton location="cta_banner" variant="secondary" />
        </div>
      </div>
    </section>
  );
}
