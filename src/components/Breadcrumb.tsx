"use client";

import { usePathname } from "next/navigation";
import { BreadcrumbTrail } from "@/components/BreadcrumbTrail";

const LABELS: Record<string, string> = {
  about: "Про магазин Академкнига",
  contacts: "Контакти",
  checkout: "Замовлення",
  success: "Підтвердження",
  "physics-math": "Фізико-математична література",
  "history-religion": "Історія, міфологія, релігія",
  cart: "Кошик",
  account: "Кабінет",
  login: "Вхід",
  register: "Реєстрація",
  search: "Пошук",
};

// Book and category pages show their own trail, with names from the catalogue.
const OWN_TRAIL = new Set(["book", "c"]);

export function Breadcrumb() {
  const segments = usePathname().split("/").filter(Boolean);

  if (segments.length === 0 || OWN_TRAIL.has(segments[0])) {
    return null;
  }

  const crumbs = segments.map((segment, i) => ({
    label: LABELS[segment] ?? decodeURIComponent(segment),
    // Unknown segments (old URLs on the 404 page) have no page to link to.
    href: LABELS[segment] && `/${segments.slice(0, i + 1).join("/")}`,
  }));

  return <BreadcrumbTrail crumbs={crumbs} />;
}
