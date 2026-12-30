"use client";

import { useRouter } from "next/navigation";
import { useLogout } from "@/hooks/useLogout";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { MyOrders } from "./MyOrders";

export function AccountClient() {
  const user = useRequireAuth();
  const logout = useLogout();
  const router = useRouter();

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
      <MyOrders />
    </div>
  );
}
