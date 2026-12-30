"use client";
import type { LoginInput } from "@/lib/ApiClient";
import { useAuth } from "@/store/auth";
import { useApi } from "./useApi";
import { useRecaptchaToken } from "./useRecaptchaToken";

export function useLogin() {
  const api = useApi();
  const setAuth = useAuth((s) => s.set);
  const getRecaptchaToken = useRecaptchaToken("login");

  return async (input: Omit<LoginInput, "recaptchaToken">): Promise<void> => {
    const recaptchaToken = await getRecaptchaToken();
    setAuth(await api.auth.login({ ...input, recaptchaToken }));
  };
}
