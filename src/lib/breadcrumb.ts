import { SITE_URL } from "@/lib/env";
import { absoluteUrl } from "@/lib/seo";

export interface Crumb {
  // Left out for a step that has no page of its own.
  href?: string;
  label: string;
}

// The same trail as in BreadcrumbTrail, for search engines. The last crumb is the
// page at `path`.
export function breadcrumbJsonLd(crumbs: Crumb[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Головна", item: SITE_URL },
      ...crumbs.map(({ href, label }, i) => {
        const page = i === crumbs.length - 1 ? path : href;
        return {
          "@type": "ListItem",
          position: i + 2,
          name: label,
          ...(page ? { item: absoluteUrl(page) } : {}),
        };
      }),
    ],
  };
}
