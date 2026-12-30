"use client";
import Link from "next/link";
import { bookPath } from "@/lib/book";
import { formatPrice } from "@/lib/money";
import { cartSubtotal, useCart } from "@/store/cart";

export function SidebarCart() {
  const items = useCart((s) => s.items);
  const subtotal = useCart(cartSubtotal);
  const remove = useCart((s) => s.remove);

  return (
    <div className="block-block clearfix block" id="block-block-cart">
      <h2>Кошик</h2>
      <div className="content">
        {items.length === 0 ? (
          <p className="ab-muted">Кошик порожній</p>
        ) : (
          <>
            <ul className="menu">
              {items.map((it) => (
                <li className="leaf" key={it.code}>
                  <Link href={bookPath(it)} title={it.titleUa}>
                    {it.titleUa.length > 40
                      ? `${it.titleUa.slice(0, 40)}…`
                      : it.titleUa}
                  </Link>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.85em",
                    }}
                  >
                    <span>
                      {it.qty} × {formatPrice(it.price)}
                    </span>
                    <button
                      className="underline"
                      onClick={() => remove(it.code)}
                      style={{
                        background: "transparent",
                        border: 0,
                        cursor: "pointer",
                        color: "#985901",
                      }}
                      type="button"
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 6, fontWeight: 700 }}>
              Разом: {formatPrice(subtotal)}
            </p>
            <p style={{ marginTop: 6 }}>
              <Link href="/cart">Переглянути</Link>
              {" · "}
              <Link href="/checkout">Оформити</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
