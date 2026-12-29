"use client";
import { useFormikContext } from "formik";
import { useEffect, useRef } from "react";

// Put inside a long form: after a submit that fails the field checks, moves to
// the first field with an error, which may be off screen.
export function FocusFirstError() {
  const { errors, isSubmitting, submitCount } = useFormikContext();
  const handled = useRef(0);
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isSubmitting || submitCount === handled.current) {
      return;
    }
    handled.current = submitCount;
    if (Object.keys(errors).length > 0) {
      marker.current
        ?.closest("form")
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [errors, isSubmitting, submitCount]);

  return <span hidden ref={marker} />;
}
