import type { OrderStatus } from "@/lib/ApiClient";

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  NEW: "Нове",
  CONFIRMED: "Підтверджене",
  SHIPPED: "Відправлене",
  DONE: "Виконане",
  CANCELLED: "Скасоване",
};
