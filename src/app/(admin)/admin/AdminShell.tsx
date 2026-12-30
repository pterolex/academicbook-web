"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useLogout } from "@/hooks/useLogout";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { ADMIN_SECTIONS } from "@/lib/admin-nav";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const user = useRequireAuth({ role: "ADMIN" });
  const logout = useLogout();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (!user) {
    return null;
  }

  return (
    <div
      className="admin-shell flex min-h-screen"
      style={{
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        background: "#f1f5f9",
        color: "#0f172a",
      }}
    >
      {/* Backdrop — only when drawer open on mobile */}
      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-shrink-0 transform flex-col transition-transform md:static md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: "#0f172a", color: "#e2e8f0" }}
      >
        <div className="border-slate-700 border-b px-4 py-4">
          <div className="text-slate-400 text-xs uppercase tracking-wider">
            Адмін
          </div>
          <div className="font-semibold text-base text-white">Академкнига</div>
          <div className="mt-1 text-slate-400 text-xs">
            {user.name ?? user.email}
          </div>
        </div>
        <nav className="flex-1 py-3 text-sm">
          {ADMIN_SECTIONS.map((it) => {
            const active = pathname === it.href;
            return (
              <Link
                className="block px-4 py-2 hover:bg-slate-800"
                href={it.href}
                key={it.href}
                onClick={() => setOpen(false)}
                style={{
                  background: active ? "#1e293b" : "transparent",
                  color: active ? "#fff" : "#cbd5e1",
                  borderLeft: active
                    ? "3px solid #38bdf8"
                    : "3px solid transparent",
                }}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>
        <div className="space-y-2 border-slate-700 border-t p-4 text-sm">
          <Link className="block text-slate-300 hover:text-white" href="/">
            ← На сайт
          </Link>
          <button
            className="text-slate-300 underline hover:text-white"
            onClick={async () => {
              await logout();
              router.push("/");
            }}
            type="button"
          >
            Вийти
          </button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar with hamburger — hidden on desktop */}
        <div
          className="flex items-center gap-3 border-slate-700 border-b px-4 md:hidden"
          style={{ background: "#0f172a", color: "#e2e8f0" }}
        >
          <button
            aria-label="Меню"
            className="min-h-[44px] px-2 text-2xl text-white leading-none"
            onClick={() => setOpen(true)}
            type="button"
          >
            ☰
          </button>
          <span className="font-semibold text-base text-white">
            Академкнига
          </span>
        </div>
        <main className="flex-1 overflow-x-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
