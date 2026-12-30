"use client";
import { useSyncExternalStore } from "react";
import { type AdminSection, overlaySection } from "@/lib/admin-nav";
import { useAuth } from "@/store/auth";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

// The admin section open on top of the storefront, or null. The URL fragment is the
// only place that keeps it, so links and the Back button work. Null for anyone but
// an admin, because anyone can open such a link.
export function useOverlaySection(): AdminSection | null {
  const isAdmin = useAuth((s) => s.user?.role === "ADMIN");
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => ""
  );
  return isAdmin ? overlaySection(hash) : null;
}

// Drops the fragment without adding a history entry.
export function closeOverlay(): void {
  const { pathname, search } = window.location;
  window.history.replaceState(null, "", pathname + search);
  // The browser reports only fragments changed by links and navigation.
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}
