import type { FormikHelpers } from "formik";
import { errorMessage } from "@/lib/error-message";

// Formik's onSubmit: runs `submit` and, if it fails, puts the reason in the form's
// status.
export function submitWithStatus<Values>(
  submit: (values: Values) => Promise<void>
) {
  return async (
    values: Values,
    { setStatus }: FormikHelpers<Values>
  ): Promise<void> => {
    setStatus(null);
    try {
      await submit(values);
    } catch (e) {
      setStatus(errorMessage(e));
    }
  };
}
