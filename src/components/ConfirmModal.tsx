"use client";
import { Modal } from "./Modal";

interface ConfirmModalProps {
  busy?: boolean;
  cancelLabel?: string;
  confirmLabel?: string;
  message?: string;
  onCancel: () => void;
  onConfirm: () => void;
  open: boolean;
  title: string;
}

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = "Видалити",
  cancelLabel = "Скасувати",
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!open) {
    return null;
  }

  return (
    <Modal label={title} onClose={() => !busy && onCancel()}>
      <div
        className="relative z-1 w-full space-y-3 border p-4"
        style={{
          background: "var(--ab-bg, #fff)",
          borderColor: "var(--ab-border)",
          maxWidth: 380,
        }}
      >
        <h2 className="text-lg">{title}</h2>
        {message && (
          <p className="text-[color:var(--ab-muted)] text-sm">{message}</p>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <button
            className="border px-3 py-1 text-sm disabled:cursor-not-allowed"
            disabled={busy}
            onClick={onCancel}
            style={{ borderColor: "var(--ab-border)" }}
            type="button"
          >
            {cancelLabel}
          </button>
          <button
            className="px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            disabled={busy}
            onClick={onConfirm}
            style={{ background: "#c0392b", color: "#fff" }}
            type="button"
          >
            {busy ? "…" : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
