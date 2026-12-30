"use client";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

// Returns a function that gets a reCAPTCHA token for the action. The token is empty
// when reCAPTCHA is off, see RecaptchaProvider.
export function useRecaptchaToken(action: string): () => Promise<string> {
  const { executeRecaptcha } = useGoogleReCaptcha();
  return async () => (executeRecaptcha ? await executeRecaptcha(action) : "");
}
