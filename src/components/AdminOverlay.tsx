"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect } from "react";
import { useAdminOverlay } from "@/store/admin-overlay";
import { useAuth } from "@/store/auth";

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

interface Section {
  Component: React.ComponentType;
  href: string;
  label: string;
}

const HOME: Section = {
  href: "/admin",
  label: "Панель адміністрування",
  Component: DashboardScreen,
};

const SECTIONS: Section[] = [
  HOME,
  { href: "/admin/orders", label: "Замовлення", Component: OrdersScreen },
  { href: "/admin/books", label: "Книги", Component: BooksScreen },
  {
    href: "/admin/categories",
    label: "Категорії",
    Component: CategoriesScreen,
  },
  { href: "/admin/import", label: "Імпорт CSV", Component: ImportScreen },
];

const OVERLAY_HASH = /^#overlay=(\/admin[^&]*)/;

// HOME's bare /admin prefix matches everything, so prefer a deeper section.
function sectionFor(path: string): Section {
  return SECTIONS.find((s) => s !== HOME && path.startsWith(s.href)) ?? HOME;
}

function hashFor(href: string): string {
  return `overlay=${href}`;
}

// Drupal-7 overlay: clicking an admin link in the toolbar renders the admin
// section in a dimmed, centred panel on top of the storefront instead of
// navigating away. Esc / scrim / × close it; the URL fragment
// (#overlay=/admin/...) keeps it bookmarkable and back-button friendly.
export function AdminOverlay() {
  const requested = useAdminOverlay((s) => s.path);
  const isAdmin = useAuth((s) => s.user?.role === "ADMIN");
  // The fragment is only a link, which anyone can open.
  const path = isAdmin ? requested : null;
  const open = useAdminOverlay((s) => s.open);
  const close = useAdminOverlay((s) => s.close);

  // Restore from the URL fragment on mount + react to back/forward.
  useEffect(() => {
    const sync = () => {
      const match = window.location.hash.match(OVERLAY_HASH);
      if (match) {
        open(decodeURIComponent(match[1]));
      } else {
        close();
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [open, close]);

  const dismiss = useCallback(() => {
    if (window.location.hash.startsWith("#overlay=")) {
      // Drop the fragment without adding a history entry.
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    close();
  }, [close]);

  // Lock body scroll + Esc-to-close while open.
  useEffect(() => {
    if (!path) {
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [path, dismiss]);

  if (!path) {
    return null;
  }

  const active = sectionFor(path);
  const Body = active.Component;

  return (
    <div className="ab-overlay-backdrop">
      <button
        aria-label="Закрити"
        className="ab-overlay-scrim"
        onClick={dismiss}
        tabIndex={-1}
        type="button"
      />
      <div
        aria-label={active.label}
        aria-modal="true"
        className="ab-overlay-panel"
        role="dialog"
      >
        <div className="ab-overlay-titlebar">
          <span className="ab-overlay-title">{active.label}</span>
          <button
            aria-label="Закрити"
            className="ab-overlay-close"
            onClick={dismiss}
            title="Закрити (Esc)"
            type="button"
          >
            ×
          </button>
        </div>
        <nav className="ab-overlay-tabs">
          {SECTIONS.map((s) => (
            <a
              className={s === active ? "ab-overlay-tab-active" : undefined}
              href={`#${hashFor(s.href)}`}
              key={s.href}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <div className="ab-overlay-body admin-shell">
          <Body />
        </div>
      </div>
    </div>
  );
}
