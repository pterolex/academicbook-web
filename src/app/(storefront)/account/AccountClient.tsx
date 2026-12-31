"use client";

import { useLogout } from "@/hooks/useLogout";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { MyOrders } from "./MyOrders";

export function AccountClient() {
  const user = useRequireAuth();
  const logout = useLogout();

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl">Кабінет: {user.name ?? user.email}</h1>
        <button
          className="border px-3 py-1 text-sm"
          onClick={logout}
          style={{ borderColor: "var(--ab-border)" }}
          type="button"
        >
          Вийти
        </button>
      </div>
      {/* Another tab can switch accounts: load the orders again then. */}
      <MyOrders key={user.id} />
    </div>
  );
}
