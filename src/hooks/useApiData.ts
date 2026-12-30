"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { errorMessage } from "@/lib/error-message";

export interface ApiData<T> {
  // Null until the first successful load. A failed reload keeps the old data.
  data: T | null;
  error: string | null;
  loading: boolean;
  reload: () => Promise<void>;
}

// Loads data on mount and again whenever `load` changes, so wrap `load` in
// useCallback. If requests overlap, only the answer to the latest one is used.
export function useApiData<T>(load: () => Promise<T>): ApiData<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const latest = useRef(0);

  const reload = useCallback(async () => {
    latest.current += 1;
    const current = latest.current;
    const isLatest = () => current === latest.current;

    setLoading(true);
    setError(null);
    try {
      const result = await load();
      if (isLatest()) {
        setData(result);
      }
    } catch (e) {
      if (isLatest()) {
        setError(errorMessage(e));
      }
    }
    if (isLatest()) {
      setLoading(false);
    }
  }, [load]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, error, loading, reload };
}
