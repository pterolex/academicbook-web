import type { OrderStatus } from "@/lib/ApiClient";

interface StatusInfo {
  color: string;
  label: string;
  // For a group of orders.
  plural: string;
}

// In the order an order goes through them.
export const ORDER_STATUSES: Record<OrderStatus, StatusInfo> = {
  NEW: { label: "Нове", plural: "Нові", color: "#38bdf8" },
  CONFIRMED: {
    label: "Підтверджене",
    plural: "Підтверджені",
    color: "#a78bfa",
  },
  SHIPPED: { label: "Відправлене", plural: "Відправлені", color: "#f59e0b" },
  DONE: { label: "Виконане", plural: "Виконані", color: "#22c55e" },
  CANCELLED: { label: "Скасоване", plural: "Скасовані", color: "#ef4444" },
};
