"use client";
import { useCallback, useState } from "react";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

export function useAdminBooks() {
  const api = useApi();
  // Text in the search box; it counts only once the search is started.
  const [q, setQ] = useState("");
  const [query, setQuery] = useState({ q: "", page: 1 });

  const { data, outdated, ...state } = useApiData(
    useCallback(
      () => api.admin.books(query.q || undefined, query.page),
      [api, query]
    )
  );

  return {
    q,
    setQ,
    search: () => setQuery({ q, page: 1 }),
    goToPage: (page: number) => setQuery((prev) => ({ ...prev, page })),
    // Books found by the previous search would look like answers to this one.
    rows: data && !outdated ? data.items : [],
    page: query.page,
    pageCount: data ? Math.max(Math.ceil(data.total / data.pageSize), 1) : 1,
    total: data?.total ?? 0,
    ...state,
  };
}
