"use client";
import dynamic from "next/dynamic";
import { closeOverlay, useOverlaySection } from "@/hooks/useOverlaySection";
import {
  ADMIN_SECTIONS,
  type AdminSection,
  overlayHash,
} from "@/lib/admin-nav";
import { Modal } from "./Modal";

const loading = () => <div className="ab-overlay-loading">Завантаження…</div>;

// The same screens as on the /admin pages, rendered here without an iframe. Lazy so
// admin code stays out of the storefront bundle until the overlay opens.
const DashboardScreen = dynamic(
  () =>
    import("@/components/admin/DashboardScreen").then((m) => m.DashboardScreen),
  { ssr: false, loading }
);
const OrdersScreen = dynamic(
  () => import("@/components/admin/OrdersScreen").then((m) => m.OrdersScreen),
  { ssr: false, loading }
);
const BooksScreen = dynamic(
  () => import("@/components/admin/BooksScreen").then((m) => m.BooksScreen),
  { ssr: false, loading }
);
const CategoriesScreen = dynamic(
  () =>
    import("@/components/admin/CategoriesScreen").then(
      (m) => m.CategoriesScreen
    ),
  { ssr: false, loading }
);
const ImportScreen = dynamic(
  () => import("@/components/admin/ImportScreen").then((m) => m.ImportScreen),
  { ssr: false, loading }
);

const SCREENS: Record<AdminSection["href"], React.ComponentType> = {
  "/admin": DashboardScreen,
  "/admin/orders": OrdersScreen,
  "/admin/books": BooksScreen,
  "/admin/categories": CategoriesScreen,
  "/admin/import": ImportScreen,
};

// Drupal-7 overlay: clicking an admin link in the toolbar renders the admin
// section in a dimmed, centred panel on top of the storefront instead of
// navigating away. Esc / scrim / × close it; the URL fragment
// (#overlay=/admin/...) keeps it bookmarkable and back-button friendly.
export function AdminOverlay() {
  const section = useOverlaySection();

  if (!section) {
    return null;
  }

  const Screen = SCREENS[section.href];

  return (
    <Modal className="ab-overlay" label={section.label} onClose={closeOverlay}>
      <div className="ab-overlay-panel">
        <div className="ab-overlay-titlebar">
          <span className="ab-overlay-title">{section.label}</span>
          <button
            aria-label="Закрити"
            className="ab-overlay-close"
            onClick={closeOverlay}
            title="Закрити (Esc)"
            type="button"
          >
            ×
          </button>
        </div>
        <nav className="ab-overlay-tabs">
          {ADMIN_SECTIONS.map((s) => (
            <a
              className={s === section ? "ab-overlay-tab-active" : undefined}
              href={overlayHash(s.href)}
              key={s.href}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <div className="ab-overlay-body admin-shell">
          <Screen />
        </div>
      </div>
    </Modal>
  );
}
