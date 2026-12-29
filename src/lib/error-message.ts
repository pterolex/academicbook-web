import type { ApiError } from "@/lib/ApiClient";

const TOO_MANY_REQUESTS = 429;
const SERVER_ERROR = 500;

// Text for a customer about a failed API call. The API words its own refusals in
// Ukrainian; field checks, limits and crashes come from its framework in English.
export function errorMessage(error: unknown): string {
  const { status, body, message } = error as ApiError;
  if (status === undefined) {
    return "Немає зв’язку з магазином. Перевірте інтернет і спробуйте ще раз.";
  }
  if (status === TOO_MANY_REQUESTS) {
    return "Забагато спроб. Зачекайте хвилину й спробуйте ще раз.";
  }
  if (status >= SERVER_ERROR) {
    return "Сталася помилка на нашому боці. Спробуйте ще раз трохи пізніше.";
  }
  if (Array.isArray((body as { message?: unknown } | null)?.message)) {
    return "Перевірте, чи правильно заповнено поля.";
  }
  return message;
}
