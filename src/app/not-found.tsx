import type { Metadata } from "next";
import StorefrontLayout from "./(storefront)/layout";
import NotFound from "./(storefront)/not-found";

export const metadata: Metadata = { title: "Сторінку не знайдено" };

// A prerendered copy would not know the requested path, and its breadcrumb would
// not match the one in the browser.
export const dynamic = "force-dynamic";

// URLs that match no route skip the storefront layout, so it is added here to
// give visitors the search box and the category list.
export default function RootNotFound() {
  return (
    <StorefrontLayout>
      <NotFound />
    </StorefrontLayout>
  );
}
