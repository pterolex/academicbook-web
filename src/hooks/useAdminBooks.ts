"use client";
import { useCallback, useState } from "react";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

export function useAdminBooks() {
  const api = useApi();
  // Text in the search box; it counts only once the search is started.
  const [q, setQ] = useState("");
  const [query, setQuery] = useState({ q: "", page: 1 });

  const { data, ...state } = useApiData(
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
    rows: data?.items ?? [],
    page: data?.page ?? 1,
    pageCount: data ? Math.max(Math.ceil(data.total / data.pageSize), 1) : 1,
    total: data?.total ?? 0,
    ...state,
  };
}
