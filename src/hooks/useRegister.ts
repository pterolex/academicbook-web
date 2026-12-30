"use client";
import type { RegisterInput } from "@/lib/ApiClient";
import { useAuth } from "@/store/auth";
import { useApi } from "./useApi";
import { useRecaptchaToken } from "./useRecaptchaToken";

// Creates an account and signs in to it.
export function useRegister() {
  const api = useApi();
  const setAuth = useAuth((s) => s.set);
  const getRecaptchaToken = useRecaptchaToken("register");

  return async (
    input: Omit<RegisterInput, "recaptchaToken">
  ): Promise<void> => {
    const recaptchaToken = await getRecaptchaToken();
    setAuth(await api.auth.register({ ...input, recaptchaToken }));
  };
}
