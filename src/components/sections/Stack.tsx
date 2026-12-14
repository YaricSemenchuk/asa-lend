import type { Content } from "@/content";
import { Icon } from "@/components/ui/Icon";
import s from "./Strip.module.css";

const INTEGRATIONS = [
  { name: "AppsFlyer", icon: "i-appsflyer" },
  { name: "Adjust", icon: "i-adjust" },
  { name: "Adapty", icon: "i-adapty" },
  { name: "Kochava", icon: "i-kochava" },
  { name: "Singular", icon: "i-singular" },
  { name: "Tenjin", icon: "i-tenjin" },
  { name: "Branch", icon: "i-branch" },
  { name: "Airbridge", icon: "i-airbridge" },
  { name: "Apphud", icon: "i-apphud" },
  { name: "RevenueCat", icon: "i-revenuecat" },
  // only exists as a bitmap, so it is a CSS mask instead of a sprite symbol
  { name: "Qonversion", icon: null },
] as const;

export function Stack({ copy }: { copy: Content["stack"] }) {
  return (
    <section className={s.strip} aria-label={copy.aria}>
      <div className={`wrap ${s.box}`}>
        <p className={s.label}>{copy.label}</p>
        <div className={s.marquee}>
          <div className={s.track}>
            {/* the second group is what makes the loop seamless */}
            {[false, true].map((clone) => (
              <ul key={String(clone)} className={s.group} aria-hidden={clone}>
                {INTEGRATIONS.map(({ name, icon }) => (
                  <li key={name}>
                    {icon ? (
                      <Icon id={icon} className={s.icon} />
                    ) : (
                      <span className={`${s.icon} ${s.qonversion}`} aria-hidden="true" />
                    )}
                    {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
