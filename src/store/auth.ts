"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SessionUser } from "@/lib/ApiClient";

interface AuthState {
  accessToken: string | null;
  clear: () => void;
  set: (data: { accessToken: string; user: SessionUser }) => void;
  setToken: (accessToken: string) => void;
  user: SessionUser | null;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      set: ({ accessToken, user }) => set({ accessToken, user }),
      setToken: (accessToken) => set({ accessToken }),
      clear: () => set({ accessToken: null, user: null }),
    }),
    { name: "ab-auth" }
  )
);
