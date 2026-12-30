"use client";
import { useCallback } from "react";
import { useCart } from "@/store/cart";
import { useApi } from "./useApi";
import { useApiData } from "./useApiData";

// Returns a function that brings the prices and stock in the cart up to date and
// says whether a price has changed.
export function useRefreshCart(): () => Promise<boolean> {
  const api = useApi();
  return useCallback(async () => {
    const codes = useCart.getState().items.map((i) => i.code);
    if (codes.length === 0) {
      return false;
    }
    const books = await api.books.byCodes(codes);
    return useCart.getState().refresh(codes, books);
  }, [api]);
}

// Refreshes the cart when a page opens. A failure is not shown: the API checks the
// total again when the order is placed.
export function useFreshCart(): { pricesChanged: boolean } {
  const { data } = useApiData(useRefreshCart());
  return { pricesChanged: data === true };
}
