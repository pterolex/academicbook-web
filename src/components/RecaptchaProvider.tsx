"use client";

import {
  GoogleReCaptchaContext,
  GoogleReCaptchaProvider,
} from "react-google-recaptcha-v3";

const NO_RECAPTCHA = { executeRecaptcha: undefined };

// Wraps the storefront so forms can call useGoogleReCaptcha(). When the site
// key is unset (local dev), forms get no executeRecaptcha and submit with an empty
// token, which the backend accepts when RECAPTCHA_SECRET_KEY is also unset. The
// context must still be provided: its default executeRecaptcha throws when called.
export function RecaptchaProvider({ children }: { children: React.ReactNode }) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (!siteKey) {
    return (
      <GoogleReCaptchaContext.Provider value={NO_RECAPTCHA}>
        {children}
      </GoogleReCaptchaContext.Provider>
    );
  }

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={siteKey}
      scriptProps={{ async: true, defer: true }}
    >
      {children}
    </GoogleReCaptchaProvider>
  );
}
