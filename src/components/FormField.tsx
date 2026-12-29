"use client";
import { useField } from "formik";
import type { HTMLInputTypeAttribute } from "react";
import { useId } from "react";

export const inputStyle = {
  borderColor: "var(--ab-border)",
  background: "var(--ab-paper)",
} as const;

export const inputClass = "w-full border px-3 py-2 rounded-sm";

export interface FormFieldProps {
  // Tells the browser which saved value to offer, such as "email".
  autoComplete?: string;
  label: string;
  name: string;
  required?: boolean;
  textarea?: boolean;
  type?: HTMLInputTypeAttribute;
}

// Single Formik field: label + input/textarea + error message. Used by every
// form (login, register, checkout) so field markup lives in one place.
export function FormField({
  name,
  label,
  autoComplete,
  type = "text",
  required = false,
  textarea = false,
}: FormFieldProps) {
  const [field, meta] = useField<string>(name);
  const id = useId();
  const error = meta.touched ? meta.error : undefined;
  const control = {
    ...field,
    "aria-describedby": error ? `${id}-error` : undefined,
    "aria-invalid": Boolean(error),
    "aria-required": required,
    autoComplete,
    className: inputClass,
    id,
    style: inputStyle,
  };

  return (
    <div className="text-sm">
      <label className="mb-1 block" htmlFor={id}>
        {label} {required && <span style={{ color: "#c0392b" }}>*</span>}
      </label>
      {textarea ? (
        <textarea {...control} rows={3} />
      ) : (
        <input {...control} type={type} />
      )}
      {error && (
        <div className="text-red-600 text-xs" id={`${id}-error`}>
          {error}
        </div>
      )}
    </div>
  );
}
