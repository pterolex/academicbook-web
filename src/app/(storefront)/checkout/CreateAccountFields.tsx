"use client";
import { Field, useFormikContext } from "formik";
import { FormField } from "@/components/FormField";
import type { CheckoutValues } from "./checkout-form";

export function CreateAccountFields() {
  const { values } = useFormikContext<CheckoutValues>();
  return (
    <div
      className="space-y-2 border p-3 text-sm"
      style={{
        borderColor: "var(--ab-border)",
        background: "var(--ab-bg-alt)",
      }}
    >
      <label className="flex items-center gap-2" htmlFor="createAccount">
        <Field id="createAccount" name="createAccount" type="checkbox" />
        Створити обліковий запис під час замовлення
      </label>
      {values.createAccount && (
        <FormField
          autoComplete="new-password"
          label="Пароль (мін. 8 символів)"
          name="password"
          required
          type="password"
        />
      )}
    </div>
  );
}
