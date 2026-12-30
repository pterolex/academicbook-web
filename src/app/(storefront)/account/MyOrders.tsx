"use client";

import { ListStatus } from "@/components/ListStatus";
import { useMyOrders } from "@/hooks/useMyOrders";
import type { MyOrder } from "@/lib/ApiClient";
import { formatPrice } from "@/lib/money";
import { ORDER_STATUSES } from "@/lib/order-status";

function MyOrderCard({ order }: { order: MyOrder }) {
  return (
    <li
      className="rounded-sm border p-3"
      style={{
        borderColor: "var(--ab-border)",
        background: "var(--ab-paper)",
      }}
    >
      <div className="flex justify-between text-sm">
        <span>#{order.code}</span>
        <span>{new Date(order.createdAt).toLocaleDateString("uk")}</span>
      </div>
      <div className="text-sm">
        {ORDER_STATUSES[order.status].label}, {formatPrice(order.subtotal)}
      </div>
      <ul className="mt-1 text-[color:var(--ab-muted)] text-xs">
        {order.items.map((i) => (
          <li key={i.id}>
            {i.titleUa} × {i.qty}
          </li>
        ))}
      </ul>
    </li>
  );
}

// Render only for a signed-in customer: it loads the orders at once.
export function MyOrders() {
  const { orders, loading, error, reload } = useMyOrders();

  return (
    <>
      <h2 className="text-lg">Мої замовлення</h2>
      <ListStatus
        count={orders.length}
        emptyText="Замовлень поки немає."
        error={error}
        loading={loading}
        onRetry={reload}
      />
      <ul className="space-y-2">
        {orders.map((order) => (
          <MyOrderCard key={order.id} order={order} />
        ))}
      </ul>
    </>
  );
}
