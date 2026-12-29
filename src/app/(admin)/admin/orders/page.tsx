"use client";
import { useState } from "react";
import { fullName } from "@/components/admin/format";
import ConfirmModal from "@/components/ConfirmModal";
import { useAdminOrders } from "@/hooks/useAdminOrders";
import type { AdminOrder, OrderStatus } from "@/lib/ApiClient";
import { ORDER_STATUS_LABEL } from "@/lib/order-status";

const STATUSES: OrderStatus[] = [
  "NEW",
  "CONFIRMED",
  "SHIPPED",
  "DONE",
  "CANCELLED",
];

export default function AdminOrders() {
  const { rows, busy, setStatus, deleteOrder } = useAdminOrders();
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
          {rows.map((o) => (
            <tr
              className="border-t align-top"
              key={o.id}
              style={{ borderColor: "var(--ab-border)" }}
            >
              <td className="p-2 font-mono">{o.code}</td>
              <td className="p-2">
                <div>{fullName(o)}</div>
                <div className="text-[color:var(--ab-muted)] text-xs">
                  {o.email} · {o.phone}
                </div>
                <ul className="mt-1 text-xs">
                  {o.items.map((i) => (
                    <li key={i.id}>
                      • {i.titleUa} × {i.qty}
                    </li>
                  ))}
                </ul>
                {o.notes && (
                  <div className="mt-1 whitespace-pre-wrap text-xs">
                    <b>Примітки:</b> {o.notes}
                  </div>
                )}
              </td>
              <td className="hidden p-2 text-xs md:table-cell">
                {o.deliveryType === "novaposhta" ? (
                  <div>
                    <div>Нова пошта</div>
                    <div className="text-[color:var(--ab-muted)]">
                      {o.city}, {!o.warehouseRef && "відділення "}
                      {o.warehouse}
                    </div>
                  </div>
                ) : (
                  <div>Самовивоз</div>
                )}
              </td>
              <td className="p-2">{Number(o.subtotal).toFixed(2)} ₴</td>
              <td className="hidden p-2 text-xs md:table-cell">
                {new Date(o.createdAt).toLocaleString("uk")}
              </td>
              <td className="p-2">
                <select
                  className="border px-2 py-1"
                  disabled={busy === o.id}
                  onChange={(e) =>
                    setStatus(o.id, e.target.value as OrderStatus)
                  }
                  style={{ borderColor: "var(--ab-border)" }}
                  value={o.status}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {ORDER_STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
              </td>
              <td className="p-2">
                <button
                  className="border px-2 py-1 text-xs"
                  disabled={busy === o.id}
                  onClick={() => setPendingDelete(o)}
                  style={{
                    borderColor: "var(--ab-border)",
                    color: "#c0392b",
                    cursor: busy === o.id ? "not-allowed" : "pointer",
                  }}
                  type="button"
                >
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p className="text-sm">Замовлень немає.</p>}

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
