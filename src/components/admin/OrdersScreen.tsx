"use client";
import { useState } from "react";
import ConfirmModal from "@/components/ConfirmModal";
import { useAdminOrders } from "@/hooks/useAdminOrders";
import type { AdminOrder } from "@/lib/ApiClient";
import { AdminTable, type Column, WIDE_ONLY } from "./AdminTable";
import { OrderRow } from "./OrderRow";
import { PageButtons } from "./PageButtons";

const COLUMNS: Column[] = [
  { title: "№" },
  { title: "Клієнт" },
  { title: "Доставка", className: WIDE_ONLY },
  { title: "Сума" },
  { title: "Дата", className: WIDE_ONLY },
  { title: "Статус" },
  { title: "" },
];

export function OrdersScreen() {
  const {
    page,
    goToPage,
    hasOlder,
    busy,
    failed,
    setStatus,
    deleteOrder,
    ...list
  } = useAdminOrders();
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
      <AdminTable columns={COLUMNS} emptyText="Замовлень немає." list={list}>
        {list.rows.map((order) => (
          <OrderRow
            busy={busy.has(order.id)}
            error={failed?.id === order.id ? failed.message : undefined}
            key={order.id}
            onDelete={() => setPendingDelete(order)}
            onStatusChange={(status) => setStatus(order.id, status)}
            order={order}
          />
        ))}
      </AdminTable>
      {(page > 1 || hasOlder) && (
        <PageButtons
          hasNext={hasOlder}
          nextLabel="Старіші"
          onPage={goToPage}
          page={page}
          previousLabel="Новіші"
        >
          Сторінка {page}
        </PageButtons>
      )}

      <ConfirmModal
        busy={pendingDelete !== null && busy.has(pendingDelete.id)}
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
