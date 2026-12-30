"use client";
import type { OrderInput } from "@/lib/ApiClient";
import { useCart } from "@/store/cart";
import { useApi } from "./useApi";
import { useRecaptchaToken } from "./useRecaptchaToken";

export type OrderDetails = Omit<OrderInput, "items" | "recaptchaToken">;

// Orders what is in the cart, empties the cart and returns the order number.
export function usePlaceOrder() {
  const api = useApi();
  const cart = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const getRecaptchaToken = useRecaptchaToken("checkout");

  return async (details: OrderDetails): Promise<string> => {
    const recaptchaToken = await getRecaptchaToken();
    const { code } = await api.orders.create({
      ...details,
      items: cart.map((i) => ({ code: i.code, qty: i.qty })),
      recaptchaToken,
    });
    clear();
    return code;
  };
}
