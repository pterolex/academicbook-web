import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";

export function TopNav() {
  return (
    <div id="navigation">
      <ul className="ab-main-menu" id="main-menu">
        {NAV_ITEMS.map((it) => (
          <li key={it.href}>
            <Link href={it.href}>{it.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
