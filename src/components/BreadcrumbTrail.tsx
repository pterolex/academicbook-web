import Link from "next/link";

export interface Crumb {
  // Left out for a step that has no page of its own.
  href?: string;
  label: string;
}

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
