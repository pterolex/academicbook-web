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

// "/admin" starts every admin path, so it is only the answer when no other
// section fits.
export function adminSectionFor(path: string): AdminSection {
  const [home, ...others] = ADMIN_SECTIONS;
  return others.find(({ href }) => path.startsWith(href)) ?? home;
}
