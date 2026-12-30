"use client";

import { captureException } from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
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
    <html lang="uk">
      <body>
        <h2>Щось пішло не так</h2>
        <button onClick={() => retry()} type="button">
          Спробувати ще раз
        </button>
      </body>
    </html>
  );
}
