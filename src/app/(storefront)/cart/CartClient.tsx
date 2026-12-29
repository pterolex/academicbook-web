"use client";

import Link from "next/link";
import { useCart } from "@/store/cart";

export function CartClient() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const subtotal = useCart((s) => s.subtotal());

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
            {items.map((i) => (
              <tr
                className="border-t"
                key={i.code}
                style={{ borderColor: "var(--ab-border)" }}
              >
                <td className="p-2">
                  <Link href={`/book/${encodeURIComponent(i.code)}`}>
                    {i.titleUa}
                  </Link>
                </td>
                <td className="p-2">
                  <input
                    className="w-16 border px-2 py-1"
                    min={1}
                    onChange={(e) =>
                      setQty(i.code, Number.parseInt(e.target.value, 10) || 1)
                    }
                    style={{ borderColor: "var(--ab-border)" }}
                    type="number"
                    value={i.qty}
                  />
                </td>
                <td className="hidden p-2 text-right sm:table-cell">
                  {i.price.toFixed(2)} ₴
                </td>
                <td className="p-2 text-right">
                  {(i.price * i.qty).toFixed(2)} ₴
                </td>
                <td className="p-2 text-right">
                  <button
                    aria-label={`Видалити «${i.titleUa}»`}
                    className="min-h-11 min-w-8"
                    onClick={() => remove(i.code)}
                    type="button"
                  >
                    ✕
                  </button>
                </td>
              </tr>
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
              <td className="p-2 text-right">{subtotal.toFixed(2)} ₴</td>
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
        <Link className="ab-btn-primary" href="/checkout">
          Оформити замовлення
        </Link>
      </div>
    </div>
  );
}
