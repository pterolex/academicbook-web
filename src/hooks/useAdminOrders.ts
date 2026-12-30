"use client";
import { useCallback, useState } from "react";
import { ADMIN_ORDERS_PAGE_SIZE, type OrderStatus } from "@/lib/ApiClient";
import { errorMessage } from "@/lib/error-message";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

export function useAdminOrders() {
  const api = useApi();
  const [page, setPage] = useState(1);
  const { data, outdated, reload, ...state } = useApiData(
    useCallback(() => api.admin.orders(page), [api, page])
  );
  // IDs of the orders being changed.
  const [busy, setBusy] = useState<ReadonlySet<string>>(new Set());
  // The last change that failed, shown next to its order.
  const [failed, setFailed] = useState<{ id: string; message: string } | null>(
    null
  );

  const change = async (id: string, request: () => Promise<void>) => {
    setBusy((ids) => new Set(ids).add(id));
    setFailed(null);
    try {
      await request();
      await reload();
    } catch (e) {
      setFailed({ id, message: errorMessage(e) });
    } finally {
      setBusy((ids) => new Set([...ids].filter((other) => other !== id)));
    }
  };

  return {
    // The orders of the previous page would look like this one.
    rows: data && !outdated ? data : [],
    page,
    goToPage: setPage,
    hasOlder: data?.length === ADMIN_ORDERS_PAGE_SIZE,
    reload,
    ...state,
    busy,
    failed,
    setStatus: (id: string, status: OrderStatus) =>
      change(id, () => api.admin.setOrderStatus(id, status)),
    deleteOrder: (id: string) => change(id, () => api.admin.deleteOrder(id)),
  };
}
