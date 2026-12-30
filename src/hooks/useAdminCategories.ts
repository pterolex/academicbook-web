"use client";
import { useCallback } from "react";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

export function useAdminCategories() {
  const api = useApi();
  const { data, ...state } = useApiData(
    useCallback(() => api.admin.categories(), [api])
  );
  return { rows: data ?? [], ...state };
}
