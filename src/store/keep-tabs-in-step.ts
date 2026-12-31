// The part of a store saved by Zustand's `persist` that this needs.
interface SavedStore {
  persist: {
    getOptions: () => { name?: string };
    rehydrate: () => Promise<void> | void;
  };
}

// Another tab, or a later page in this one, may have changed the saved state. Without
// this, the page goes on with its old copy, and its next change saves that copy over
// the newer one.
export function keepTabsInStep({ persist }: SavedStore): void {
  if (typeof window === "undefined") {
    return;
  }
  window.addEventListener("storage", (e) => {
    if (e.key === persist.getOptions().name) {
      persist.rehydrate();
    }
  });
  // A page restored by the Back button missed the changes made while it was away.
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      persist.rehydrate();
    }
  });
}
