"use client";
import type { OrderInput } from "@/lib/ApiClient";
import { ApiError } from "@/lib/api-error";
import { cartSubtotal, useCart } from "@/store/cart";
import { useApi } from "./useApi";
import { useRefreshCart } from "./useFreshCart";
import { useRecaptchaToken } from "./useRecaptchaToken";

export type OrderDetails = Omit<
  OrderInput,
  "expectedSubtotal" | "items" | "recaptchaToken"
>;

// Orders what is in the cart, empties the cart and returns the order number.
export function usePlaceOrder() {
  const api = useApi();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const refreshCart = useRefreshCart();
  const getRecaptchaToken = useRecaptchaToken("checkout");

  return async (details: OrderDetails): Promise<string> => {
    const recaptchaToken = await getRecaptchaToken();
    try {
      const { code } = await api.orders.create({
        ...details,
        items: items.map((i) => ({ code: i.code, qty: i.qty })),
        // The API refuses the order if prices have changed since.
        expectedSubtotal: cartSubtotal({ items }).toFixed(2),
        recaptchaToken,
      });
      clear();
      return code;
    } catch (e) {
      if (e instanceof ApiError) {
        // Prices or stock may be why it was refused. Show the current ones; if
        // that fails too, the refusal is still what the customer needs to see.
        await refreshCart().catch(() => false);
      }
      throw e;
    }
  };
}
