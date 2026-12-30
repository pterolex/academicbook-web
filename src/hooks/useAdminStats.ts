"use client";
import { useCallback, useState } from "react";
import type { DateRange } from "@/lib/ApiClient";
import { presetRange } from "@/lib/date-range";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

export function useAdminStats() {
  const api = useApi();
  const [range, setRange] = useState<DateRange>(() => presetRange(30));
  const { data: stats, ...state } = useApiData(
    useCallback(() => api.admin.stats(range), [api, range])
  );
  return { stats, range, setRange, ...state };
}
