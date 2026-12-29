import { api } from "@/lib/api";
import { groupCategories } from "@/lib/category";
import { withUncachedFallback } from "@/lib/uncached-fallback";
import { MobileBar } from "./MobileBar";

export async function MobileHeader() {
  const categories = await withUncachedFallback(api.categories(), []);
  return <MobileBar groups={groupCategories(categories)} />;
}
