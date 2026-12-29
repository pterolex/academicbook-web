"use client";

import { captureException } from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    captureException(error);
  }, [error]);

  return (
    <html lang="uk">
      <body>
        <h2>Щось пішло не так</h2>
        <button onClick={() => reset()} type="button">
          Спробувати ще раз
        </button>
      </body>
    </html>
  );
}
