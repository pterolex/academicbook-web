export function ErrorNotice({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      className="border p-2 text-sm"
      role="alert"
      style={{ borderColor: "#c0392b", color: "#c0392b" }}
    >
      {message}
      {onRetry && (
        <>
          {" "}
          <button className="underline" onClick={onRetry} type="button">
            Спробувати ще раз
          </button>
        </>
      )}
    </div>
  );
}
