"use client";
import Link from "next/link";
import { bookPath } from "@/lib/book";
import { formatPrice } from "@/lib/money";
import { type CartItem, cartSubtotal, useCart } from "@/store/cart";
import { SidebarBlock } from "./SidebarBlock";

const MAX_TITLE = 40;

const shorten = (title: string): string =>
  title.length > MAX_TITLE ? `${title.slice(0, MAX_TITLE)}…` : title;

function SidebarCartItem({
  item,
  onRemove,
}: {
  item: CartItem;
  onRemove: () => void;
}) {
  return (
    <li className="leaf">
      <Link href={bookPath(item)} title={item.titleUa}>
        {shorten(item.titleUa)}
      </Link>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.85em",
        }}
      >
        <span>
          {item.qty} × {formatPrice(item.price)}
        </span>
        <button
          aria-label={`Видалити «${item.titleUa}»`}
          className="underline"
          onClick={onRemove}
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
  );
}

export function SidebarCart() {
  const items = useCart((s) => s.items);
  const subtotal = useCart(cartSubtotal);
  const remove = useCart((s) => s.remove);

  return (
    <SidebarBlock id="block-block-cart" title="Кошик">
      {items.length === 0 ? (
        <p className="ab-muted">Кошик порожній</p>
      ) : (
        <>
          <ul className="menu">
            {items.map((item) => (
              <SidebarCartItem
                item={item}
                key={item.code}
                onRemove={() => remove(item.code)}
              />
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
    </SidebarBlock>
  );
}
