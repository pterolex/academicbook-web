"use client";
import { ApiClient } from "@/lib/ApiClient";
import { API_URL } from "@/lib/env";
import { useAuth } from "@/store/auth";

// One client for the whole app. It reads the token from the auth store for each
// request, so a refresh does not replace it. Hooks load data in effects that depend
// on the client: a new one would make them load again and undo what the user typed.
// On a 401 the client silently refreshes via the httpOnly cookie and saves the new
// token; if the API refuses the refresh the session is cleared.
const client = new ApiClient({
  baseUrl: API_URL,
  getToken: () => useAuth.getState().accessToken,
  onTokenRefreshed: (token) => useAuth.getState().setToken(token),
  onAuthExpired: () => useAuth.getState().expire(),
});

export function useApi(): ApiClient {
  return client;
}
