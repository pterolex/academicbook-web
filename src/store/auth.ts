"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SessionUser } from "@/lib/ApiClient";
import { keepTabsInStep } from "./keep-tabs-in-step";

interface AuthState {
  accessToken: string | null;
  // The user signed out.
  clear: () => void;
  // The API ended the session, for example because it is too old.
  expire: () => void;
  // Whose session ran out, until someone signs in or out. The same person is
  // probably still here, so a form can keep what they typed.
  expiredUserId: string | null;
  set: (data: { accessToken: string; user: SessionUser }) => void;
  setToken: (accessToken: string) => void;
  user: SessionUser | null;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      expiredUserId: null,
      user: null,
      set: ({ accessToken, user }) =>
        set({ accessToken, expiredUserId: null, user }),
      setToken: (accessToken) => set({ accessToken }),
      clear: () => set({ accessToken: null, expiredUserId: null, user: null }),
      expire: () =>
        set((s) => ({
          accessToken: null,
          expiredUserId: s.user?.id ?? s.expiredUserId,
          user: null,
        })),
    }),
    { name: "ab-auth" }
  )
);

// All tabs share the refresh cookie, so they must agree on whose session it is.
keepTabsInStep(useAuth);
