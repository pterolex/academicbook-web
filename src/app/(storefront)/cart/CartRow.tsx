"use client";

import Link from "next/link";
import { StockNotice } from "@/components/StockNotice";
import { bookPath } from "@/lib/book";
import { formatPrice } from "@/lib/money";
import { type CartItem, useCart } from "@/store/cart";

export function CartRow({ item }: { item: CartItem }) {
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  return (
    <tr className="border-t" style={{ borderColor: "var(--ab-border)" }}>
      <td className="p-2">
        <Link href={bookPath(item)}>{item.titleUa}</Link>
        <StockNotice item={item} />
      </td>
      <td className="p-2">
        <input
          className="w-16 border px-2 py-1"
          min={1}
          onChange={(e) =>
            setQty(item.code, Number.parseInt(e.target.value, 10) || 1)
          }
          style={{ borderColor: "var(--ab-border)" }}
          type="number"
          value={item.qty}
        />
      </td>
      <td className="hidden p-2 text-right sm:table-cell">
        {formatPrice(item.price)}
      </td>
      <td className="p-2 text-right">{formatPrice(item.price * item.qty)}</td>
      <td className="p-2 text-right">
        <button
          aria-label={`Видалити «${item.titleUa}»`}
          className="min-h-11 min-w-8"
          onClick={() => remove(item.code)}
          type="button"
        >
          ✕
        </button>
      </td>
    </tr>
  );
}
