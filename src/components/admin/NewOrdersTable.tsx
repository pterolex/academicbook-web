import type { Stats } from "@/lib/ApiClient";
import { formatPrice } from "@/lib/money";
import { Card } from "./Card";
import { fullName } from "./format";

export function NewOrdersTable({ orders }: { orders: Stats["newOrders"] }) {
  return (
    <Card title={`Нові замовлення (${orders.length})`}>
      <table className="w-full text-sm">
        <thead className="text-left text-slate-500 text-xs uppercase">
          <tr>
            <th className="py-2">№</th>
            <th>Клієнт</th>
            <th>Контакти</th>
            <th>Сума</th>
            <th>Час</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr
              className="border-t"
              key={o.id}
              style={{ borderColor: "#e2e8f0" }}
            >
              <td className="py-2 font-mono text-xs">{o.code}</td>
              <td>{fullName(o)}</td>
              <td className="text-slate-500 text-xs">
                <div>{o.email}</div>
                <div>{o.phone}</div>
              </td>
              <td>{formatPrice(o.subtotal)}</td>
              <td className="text-slate-500 text-xs">
                {new Date(o.createdAt).toLocaleString("uk")}
              </td>
            </tr>
          ))}
          {orders.length === 0 && (
            <tr>
              <td className="py-3 text-slate-500" colSpan={5}>
                Немає замовлень зі статусом «Нове».
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Card>
  );
}
