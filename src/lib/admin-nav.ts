// Admin sections, in menu order. Used by the admin sidebar, the storefront toolbar
// and the overlay it opens.
export const ADMIN_SECTIONS = [
  { href: "/admin", label: "Огляд" },
  { href: "/admin/orders", label: "Замовлення" },
  { href: "/admin/books", label: "Книги" },
  { href: "/admin/categories", label: "Категорії" },
  { href: "/admin/import", label: "Імпорт CSV" },
] as const;

export type AdminSection = (typeof ADMIN_SECTIONS)[number];

// The URL fragment that opens a section on top of the storefront.
export const overlayHash = (href: AdminSection["href"]): string =>
  `#overlay=${href}`;

export const overlaySection = (hash: string): AdminSection | null =>
  ADMIN_SECTIONS.find(({ href }) => overlayHash(href) === hash) ?? null;
