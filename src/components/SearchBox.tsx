"use client";

import { useSearchParams } from "next/navigation";

export function SearchBox() {
  const q = useSearchParams().get("q") ?? "";
  return (
    <search>
      <form action="/search" className="ab-search flex gap-2" method="get">
        <input
          aria-label="Пошук"
          className="flex-1 rounded-sm border px-3 py-2"
          defaultValue={q}
          key={q}
          name="q"
          placeholder="Автор, назва або видавництво"
          style={{
            borderColor: "var(--ab-border)",
            background: "var(--ab-paper)",
          }}
          type="search"
        />
        <button className="ab-btn-primary" type="submit">
          Пошук
        </button>
      </form>
    </search>
  );
}
