"use client";

import Link from "next/link";
import { PricesChangedNotice } from "@/components/PricesChangedNotice";
import { useFreshCart } from "@/hooks/useFreshCart";
import { formatPrice } from "@/lib/money";
import { cartSubtotal, hasShortage, useCart } from "@/store/cart";
import { CartRow } from "./CartRow";

export function CartClient() {
  const items = useCart((s) => s.items);
  const { pricesChanged } = useFreshCart();
  const subtotal = useCart(cartSubtotal);
  const short = useCart(hasShortage);

  if (items.length === 0) {
    return (
      <div className="space-y-2">
        <h1 className="text-xl">Кошик</h1>
        <p>Кошик порожній.</p>
        <Link href="/">← До каталогу</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl">Кошик</h1>
      {pricesChanged && <PricesChangedNotice />}
      <div className="overflow-x-auto">
        <table
          className="w-full border text-sm"
          style={{ borderColor: "var(--ab-border)" }}
        >
          <thead style={{ background: "var(--ab-bg-alt)" }}>
            <tr className="text-left">
              <th className="p-2">Книга</th>
              <th className="w-24 p-2">Кіл-ть</th>
              <th className="hidden w-24 p-2 text-right sm:table-cell">Ціна</th>
              <th className="w-24 p-2 text-right">Сума</th>
              <th className="w-8 p-2" />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <CartRow item={item} key={item.code} />
            ))}
          </tbody>
          <tfoot>
            <tr
              className="border-t font-semibold"
              style={{ borderColor: "var(--ab-border)" }}
            >
              <td className="p-2" colSpan={2}>
                Разом
              </td>
              <td className="hidden p-2 sm:table-cell" />
              <td className="p-2 text-right">{formatPrice(subtotal)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          className="border px-3 py-2"
          href="/"
          style={{ borderColor: "var(--ab-border)" }}
        >
          Продовжити покупки
        </Link>
        {short ? (
          <button className="ab-btn-primary" disabled type="button">
            Оформити замовлення
          </button>
        ) : (
          <Link className="ab-btn-primary" href="/checkout">
            Оформити замовлення
          </Link>
        )}
      </div>
    </div>
  );
}
