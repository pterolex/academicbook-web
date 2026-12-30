"use client";
import { useCallback, useState } from "react";
import type { OrderStatus } from "@/lib/ApiClient";
import { errorMessage } from "@/lib/error-message";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

export function useAdminOrders() {
  const api = useApi();
  const { data, reload, ...state } = useApiData(
    useCallback(() => api.admin.orders(), [api])
  );
  // ID of the order being changed.
  const [busy, setBusy] = useState<string | null>(null);
  // The last change that failed, shown next to its order.
  const [failed, setFailed] = useState<{ id: string; message: string } | null>(
    null
  );

  const change = async (id: string, request: () => Promise<void>) => {
    setBusy(id);
    setFailed(null);
    try {
      await request();
      await reload();
    } catch (e) {
      setFailed({ id, message: errorMessage(e) });
    } finally {
      setBusy(null);
    }
  };

  return {
    rows: data ?? [],
    reload,
    ...state,
    busy,
    failed,
    setStatus: (id: string, status: OrderStatus) =>
      change(id, () => api.admin.setOrderStatus(id, status)),
    deleteOrder: (id: string) => change(id, () => api.admin.deleteOrder(id)),
  };
}
