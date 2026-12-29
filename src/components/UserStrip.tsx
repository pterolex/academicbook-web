"use client";
import Link from "next/link";
import { useAuth } from "@/store/auth";
import { cartCount, useCart } from "@/store/cart";

export function UserStrip() {
  const count = useCart(cartCount);
  const user = useAuth((s) => s.user);

  return (
    <div className="ab-userstrip">
      {user ? (
        <Link href="/account">Кабінет</Link>
      ) : (
        <Link href="/login">Вхід</Link>
      )}
      <Link href="/cart">
        <span aria-live="polite">
          Кошик{count > 0 && <strong> ({count})</strong>}
        </span>
      </Link>
    </div>
  );
}
