"use client";

import { captureException } from "@sentry/nextjs";
import { useEffect } from "react";
import { ErrorNotice } from "@/components/ErrorNotice";

// Shown inside the storefront layout, so search and contacts stay in place when a
// page fails, usually because the API is down.
export default function StorefrontError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    captureException(error);
  }, [error]);

  return (
    <div className="space-y-3">
      <h1 className="text-xl">Сторінка тимчасово недоступна</h1>
      <ErrorNotice
        message="Не вдалося завантажити дані. Спробуйте ще раз трохи пізніше."
        onRetry={retry}
      />
    </div>
  );
}
