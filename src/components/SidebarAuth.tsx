"use client";
import Link from "next/link";
import { useLogout } from "@/hooks/useLogout";
import { useAuth } from "@/store/auth";
import { SidebarBlock } from "./SidebarBlock";

export function SidebarAuth() {
  const user = useAuth((s) => s.user);
  const logout = useLogout();

  return (
    <SidebarBlock id="block-block-auth" title={user ? "Кабінет" : "Вхід"}>
      {user ? (
        <>
          <p>
            <strong>{user.name ?? user.email}</strong>
          </p>
          <ul className="menu">
            <li className="leaf">
              <Link href="/account">Мій кабінет</Link>
            </li>
            <li className="leaf">
              <Link href="/account">Мої замовлення</Link>
            </li>
            {user.role === "ADMIN" && (
              <li className="leaf">
                <Link href="/admin">Адмін-панель</Link>
              </li>
            )}
          </ul>
          <p style={{ marginTop: 6 }}>
            <button
              className="underline"
              onClick={logout}
              style={{
                background: "transparent",
                border: 0,
                cursor: "pointer",
                color: "#985901",
                padding: 0,
                font: "inherit",
              }}
              type="button"
            >
              Вийти
            </button>
          </p>
        </>
      ) : (
        <ul className="menu">
          <li className="leaf">
            <Link href="/login">Вхід</Link>
          </li>
          <li className="leaf">
            <Link href="/register">Реєстрація</Link>
          </li>
        </ul>
      )}
    </SidebarBlock>
  );
}
