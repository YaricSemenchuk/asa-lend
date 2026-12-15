import { Button } from "@/components/ui/Button";
import { compare } from "@/content/compare";
import { DemoButton } from "./DemoButton";
import s from "./Compare.module.css";

export function CompareHero({
  eyebrow,
  title,
  migrate = false,
}: {
  eyebrow: string;
  title: string;
  /** "Migrate now" before the demo button; without it the demo button leads. */
  migrate?: boolean;
}) {
  return (
    <div className={`wrap ${s.hero}`}>
      <p className={s.eyebrow}>{eyebrow}</p>
      <h1 className="h-hero">{title}</h1>
      <p className={s.lede}>{compare.hero.lede}</p>
      <div className={s.buttons}>
        {migrate && <Button href="#migrate">{compare.migrateNow}</Button>}
        <DemoButton location="hero" variant={migrate ? "secondary" : "primary"} />
      </div>
      <p className={s.note}>{compare.hero.note}</p>
    </div>
  );
}
