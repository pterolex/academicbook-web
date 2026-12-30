import type { AdminOrder, OrderStatus } from "@/lib/ApiClient";
import { ORDER_STATUS_LABEL } from "@/lib/order-status";
import { fullName } from "./format";

const STATUSES: OrderStatus[] = [
  "NEW",
  "CONFIRMED",
  "SHIPPED",
  "DONE",
  "CANCELLED",
];

function Customer({ order }: { order: AdminOrder }) {
  return (
    <>
      <div>{fullName(order)}</div>
      <div className="text-[color:var(--ab-muted)] text-xs">
        {order.email} · {order.phone}
      </div>
      <ul className="mt-1 text-xs">
        {order.items.map((i) => (
          <li key={i.id}>
            • {i.titleUa} × {i.qty}
          </li>
        ))}
      </ul>
      {order.notes && (
        <div className="mt-1 whitespace-pre-wrap text-xs">
          <b>Примітки:</b> {order.notes}
        </div>
      )}
    </>
  );
}

function Delivery({ order }: { order: AdminOrder }) {
  if (order.deliveryType !== "novaposhta") {
    return <div>Самовивоз</div>;
  }
  return (
    <>
      <div>Нова пошта</div>
      <div className="text-[color:var(--ab-muted)]">
        {order.city}, {!order.warehouseRef && "відділення "}
        {order.warehouse}
      </div>
    </>
  );
}

export function OrderRow({
  order,
  busy,
  error,
  onDelete,
  onStatusChange,
}: {
  order: AdminOrder;
  busy: boolean;
  // Why the last change to this order failed.
  error?: string;
  onDelete: () => void;
  onStatusChange: (status: OrderStatus) => void;
}) {
  return (
    <tr
      className="border-t align-top"
      style={{ borderColor: "var(--ab-border)" }}
    >
      <td className="p-2 font-mono">{order.code}</td>
      <td className="p-2">
        <Customer order={order} />
      </td>
      <td className="hidden p-2 text-xs md:table-cell">
        <Delivery order={order} />
      </td>
      <td className="p-2">{Number(order.subtotal).toFixed(2)} ₴</td>
      <td className="hidden p-2 text-xs md:table-cell">
        {new Date(order.createdAt).toLocaleString("uk")}
      </td>
      <td className="p-2">
        <select
          className="border px-2 py-1"
          disabled={busy}
          onChange={(e) => onStatusChange(e.target.value as OrderStatus)}
          style={{ borderColor: "var(--ab-border)" }}
          value={order.status}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {ORDER_STATUS_LABEL[s]}
            </option>
          ))}
        </select>
        {error && (
          <div className="mt-1 text-red-600 text-xs" role="alert">
            {error}
          </div>
        )}
      </td>
      <td className="p-2">
        <button
          className="border px-2 py-1 text-xs"
          disabled={busy}
          onClick={onDelete}
          style={{
            borderColor: "var(--ab-border)",
            color: "#c0392b",
            cursor: busy ? "not-allowed" : "pointer",
          }}
          type="button"
        >
          Видалити
        </button>
      </td>
    </tr>
  );
}
