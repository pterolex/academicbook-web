"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId } from "react";
import { inputStyle } from "@/components/FormField";
import { DEFAULT_SORT, parseSort, SORTS } from "@/lib/sort";

// Keeps the order in the URL. A new order starts from the first page.
export function SortSelect() {
  const id = useId();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const change = (value: string) => {
    const next = new URLSearchParams(params);
    next.delete("page");
    next.delete("sort");
    if (value !== DEFAULT_SORT) {
      next.set("sort", value);
    }
    const query = next.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      <label htmlFor={id}>Порядок</label>
      <select
        className="min-h-11 rounded-sm border px-2 sm:min-h-9"
        id={id}
        onChange={(e) => change(e.target.value)}
        style={inputStyle}
        value={parseSort(params.get("sort") ?? undefined) ?? DEFAULT_SORT}
      >
        {SORTS.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
