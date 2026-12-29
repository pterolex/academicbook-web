import Link from "next/link";

const ITEMS: Array<{ label: string; href: string }> = [
  { label: "Про магазин Академкнига", href: "/about" },
  { label: "Контакти", href: "/contacts" },
  { label: "Фізико-математична література", href: "/physics-math" },
  { label: "Історія, міфологія, релігія", href: "/history-religion" },
];

export function TopNav() {
  return (
    <div id="navigation">
      <ul className="ab-main-menu" id="main-menu">
        {ITEMS.map((it) => (
          <li key={it.href}>
            <Link href={it.href}>{it.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
