"use client";
import { useCallback } from "react";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

// Orders of the signed-in customer.
export function useMyOrders() {
  const api = useApi();
  const { data, ...state } = useApiData(
    useCallback(() => api.orders.mine(), [api])
  );
  return { orders: data ?? [], ...state };
}
