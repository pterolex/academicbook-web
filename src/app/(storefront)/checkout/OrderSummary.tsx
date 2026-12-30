"use client";
import Link from "next/link";
import { PricesChangedNotice } from "@/components/PricesChangedNotice";
import { StockNotice } from "@/components/StockNotice";
import { formatPrice } from "@/lib/money";
import { cartSubtotal, useCart } from "@/store/cart";

export function OrderSummary({ pricesChanged }: { pricesChanged: boolean }) {
  const items = useCart((s) => s.items);
  const subtotal = useCart(cartSubtotal);
  return (
    <div
      className="border p-3"
      style={{
        borderColor: "var(--ab-border)",
        background: "var(--ab-paper)",
      }}
    >
      <div className="mb-1 flex justify-between gap-3">
        <span className="font-semibold">Замовлення</span>
        <Link className="text-sm" href="/cart">
          Змінити кошик
        </Link>
      </div>
      {pricesChanged && <PricesChangedNotice />}
      <ul className="space-y-1 text-sm">
        {items.map((i) => (
          <li key={i.code}>
            {i.titleUa} × {i.qty} = {formatPrice(i.price * i.qty)}
            <StockNotice item={i} />
          </li>
        ))}
      </ul>
      <div className="mt-2 font-semibold">Разом: {formatPrice(subtotal)}</div>
    </div>
  );
}
