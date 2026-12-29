"use client";

import { useRouter } from "next/navigation";
import { useLogout } from "@/hooks/useLogout";
import { useMyOrders } from "@/hooks/useMyOrders";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { ORDER_STATUS_LABEL } from "@/lib/order-status";

export function AccountClient() {
  const user = useRequireAuth();
  const logout = useLogout();
  const router = useRouter();
  const orders = useMyOrders();

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl">Кабінет: {user.name ?? user.email}</h1>
        <button
          className="border px-3 py-1 text-sm"
          onClick={async () => {
            await logout();
            router.push("/");
          }}
          style={{ borderColor: "var(--ab-border)" }}
          type="button"
        >
          Вийти
        </button>
      </div>
      <h2 className="text-lg">Мої замовлення</h2>
      {orders.length === 0 ? (
        <p>Замовлень поки немає.</p>
      ) : (
        <ul className="space-y-2">
          {orders.map((o) => (
            <li
              className="rounded-sm border p-3"
              key={o.id}
              style={{
                borderColor: "var(--ab-border)",
                background: "var(--ab-paper)",
              }}
            >
              <div className="flex justify-between text-sm">
                <span>#{o.code}</span>
                <span>{new Date(o.createdAt).toLocaleDateString("uk")}</span>
              </div>
              <div className="text-sm">
                {ORDER_STATUS_LABEL[o.status]}, {Number(o.subtotal).toFixed(2)}{" "}
                ₴
              </div>
              <ul className="mt-1 text-[color:var(--ab-muted)] text-xs">
                {o.items.map((i) => (
                  <li key={i.id}>
                    {i.titleUa} × {i.qty}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
