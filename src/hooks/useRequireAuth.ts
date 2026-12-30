"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { SessionUser } from "@/lib/ApiClient";
import { useAuth } from "@/store/auth";

// Client-side route guard. Redirects to /login when signed out, and to "/" when
// a required role is missing. Returns the user (or null while redirecting) so
// callers can short-circuit rendering with `if (!user) return null`.
export function useRequireAuth(opts?: {
  role?: SessionUser["role"];
}): SessionUser | null {
  const user = useAuth((s) => s.user);
  const router = useRouter();
  const role = opts?.role;

  // Check the store itself, not `user`: right after a page load `user` is still
  // the server-rendered null, although the saved session is already restored.
  useEffect(() => {
    const check = () => {
      const current = useAuth.getState().user;
      if (!current) {
        router.replace("/login");
      } else if (role && current.role !== role) {
        router.replace("/");
      }
    };
    check();
    return useAuth.subscribe(check);
  }, [router, role]);

  if (!user || (role && user.role !== role)) {
    return null;
  }
  return user;
}
