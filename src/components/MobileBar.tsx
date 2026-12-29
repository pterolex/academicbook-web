"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { CategoryGroup } from "@/lib/category";
import { NAV_ITEMS } from "@/lib/nav";
import { useAuth } from "@/store/auth";
import { cartCount, useCart } from "@/store/cart";
import { CategoryList } from "./CategoryList";

// Header for narrow screens: menu, logo and cart in one row that stays in view.
export function MobileBar({ groups }: { groups: CategoryGroup[] }) {
  const menu = useRef<HTMLDialogElement>(null);
  const count = useCart(cartCount);
  const user = useAuth((s) => s.user);
  const close = () => menu.current?.close();

  return (
    <div className="ab-mobilebar">
      <button
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
        type="button"
      >
        Меню
      </button>
      <Link href="/">
        <Image
          alt="Академкнига, на головну"
          height={193}
          priority
          src="/logo.gif"
          unoptimized
          width={931}
        />
      </Link>
      <Link href="/cart">
        <span aria-live="polite">
          Кошик{count > 0 && <strong> ({count})</strong>}
        </span>
      </Link>

      <dialog aria-label="Меню" className="ab-menu" ref={menu}>
        <div className="ab-menu-top">
          <Link href={user ? "/account" : "/login"} onClick={close}>
            {user ? "Кабінет" : "Вхід"}
          </Link>
          <button onClick={close} type="button">
            Закрити
          </button>
        </div>
        <h2>Каталог</h2>
        <CategoryList groups={groups} onNavigate={close} />
        <h2>Магазин</h2>
        <ul>
          {NAV_ITEMS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={close}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </div>
  );
}
