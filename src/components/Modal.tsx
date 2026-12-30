"use client";
import type { ReactNode, SyntheticEvent } from "react";
import { useLayoutEffect, useRef } from "react";

// A dialog over a dimmed page. The browser keeps the focus inside, returns it after
// closing and lets Esc close only the top dialog. Render it only while it is open.
export function Modal({
  label,
  className = "",
  onClose,
  children,
}: {
  label: string;
  className?: string;
  // Esc or a click outside.
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // A layout effect, because its cleanup runs while the dialog is still on the page.
  // Closing it there is what returns the focus.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const onCancel = (e: SyntheticEvent) => {
    // React also passes on the Esc of a dialog opened inside this one.
    if (e.target !== e.currentTarget) {
      return;
    }
    e.preventDefault();
    onClose();
  };

  return (
    <dialog
      aria-label={label}
      className={`ab-modal ${className}`}
      onCancel={onCancel}
      ref={ref}
    >
      {children}
      <button
        aria-label="Закрити"
        className="ab-modal-scrim"
        onClick={onClose}
        tabIndex={-1}
        type="button"
      />
    </dialog>
  );
}
