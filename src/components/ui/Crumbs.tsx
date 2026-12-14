import { Link } from "@/i18n/navigation";
import s from "./Crumbs.module.css";

/** Where the page sits: its section, then the page itself. */
export function Crumbs({
  label,
  parent,
  current,
}: {
  label: string;
  parent: { href: string; title: string };
  current: string;
}) {
  return (
    <nav aria-label={label}>
      <ol className={s.crumbs}>
        <li>
          <Link href={parent.href}>{parent.title}</Link>
          <img src="/icons/crumb.svg" alt="" width={12} height={20} />
        </li>
        <li>
          <span aria-current="page">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
