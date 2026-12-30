import { ApiError, ConnectionError } from "@/lib/api-error";

const TOO_MANY_REQUESTS = 429;
const SERVER_ERROR = 500;

// Text for a person about a failed action. The API words its own refusals in
// Ukrainian; field checks, limits and crashes come from its framework in English.
export function errorMessage(error: unknown): string {
  if (error instanceof ConnectionError) {
    return "Немає зв’язку з магазином. Перевірте інтернет і спробуйте ще раз.";
  }
  if (!(error instanceof ApiError)) {
    return "Щось пішло не так. Оновіть сторінку й спробуйте ще раз.";
  }
  const { status, body, message } = error;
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
