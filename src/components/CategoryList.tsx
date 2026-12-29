"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CategoryGroup } from "@/lib/category";

// Groups open and close; the first one and the one being browsed start open.
export function CategoryList({
  groups,
  onNavigate,
}: {
  groups: CategoryGroup[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  if (groups.length === 0) {
    return <p className="ab-muted">Каталог порожній</p>;
  }

  return groups.map(({ title, categories }, i) => (
    <details
      className="ab-category-group"
      key={title}
      open={i === 0 || categories.some((c) => pathname === `/c/${c.slug}`)}
    >
      <summary>{title}</summary>
      <ul>
        {categories.map(({ slug, name }) => (
          <li key={slug}>
            <Link
              aria-current={pathname === `/c/${slug}` ? "page" : undefined}
              href={`/c/${slug}`}
              onClick={onNavigate}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  ));
}
