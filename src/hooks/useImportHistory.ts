"use client";
import { useCallback } from "react";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

const HISTORY_LIMIT = 20;

export function useImportHistory() {
  const api = useApi();
  const { data, ...state } = useApiData(
    useCallback(() => api.admin.importHistory(HISTORY_LIMIT), [api])
  );
  return { rows: data ?? [], ...state };
}
