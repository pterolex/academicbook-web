"use client";
import { useState } from "react";
import { OrderRow } from "@/components/admin/OrderRow";
import ConfirmModal from "@/components/ConfirmModal";
import { ListStatus } from "@/components/ListStatus";
import { useAdminOrders } from "@/hooks/useAdminOrders";
import type { AdminOrder } from "@/lib/ApiClient";

export function OrdersScreen() {
  const { rows, loading, error, reload, busy, failed, setStatus, deleteOrder } =
    useAdminOrders();
  const [pendingDelete, setPendingDelete] = useState<AdminOrder | null>(null);

  const confirmDelete = async () => {
    if (!pendingDelete) {
      return;
    }
    await deleteOrder(pendingDelete.id);
    setPendingDelete(null);
  };

  return (
    <div className="space-y-3">
      <h1 className="text-xl">Замовлення</h1>
      <ListStatus
        count={rows.length}
        emptyText="Замовлень немає."
        error={error}
        loading={loading}
        onRetry={reload}
      />
      <table
        className="w-full border text-sm"
        style={{ borderColor: "var(--ab-border)" }}
      >
        <thead style={{ background: "var(--ab-bg-alt)" }}>
          <tr className="text-left">
            <th className="p-2">№</th>
            <th className="p-2">Клієнт</th>
            <th className="hidden p-2 md:table-cell">Доставка</th>
            <th className="p-2">Сума</th>
            <th className="hidden p-2 md:table-cell">Дата</th>
            <th className="p-2">Статус</th>
            <th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((order) => (
            <OrderRow
              busy={busy === order.id}
              error={failed?.id === order.id ? failed.message : undefined}
              key={order.id}
              onDelete={() => setPendingDelete(order)}
              onStatusChange={(status) => setStatus(order.id, status)}
              order={order}
            />
          ))}
        </tbody>
      </table>

      <ConfirmModal
        busy={pendingDelete ? busy === pendingDelete.id : false}
        message={
          pendingDelete
            ? `Замовлення №${pendingDelete.code} буде видалено назавжди. Цю дію не можна скасувати.`
            : undefined
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        open={pendingDelete !== null}
        title="Видалити замовлення?"
      />
    </div>
  );
}
