import Link from "next/link";
import type { Crumb } from "@/lib/breadcrumb";

// The last crumb is the current page.
export function BreadcrumbTrail({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Хлібні крихти" className="ab-breadcrumb">
      <Link href="/">Головна</Link>
      {crumbs.map(({ href, label }, i) => {
        const last = i === crumbs.length - 1;
        return (
          <span key={`${href}${label}`}>
            <span className="ab-breadcrumb-sep"> » </span>
            {last || !href ? (
              <span aria-current={last ? "page" : undefined}>{label}</span>
            ) : (
              <Link href={href}>{label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
