"use client";
import { Field, useFormikContext } from "formik";
import type { CheckoutValues } from "./checkout-form";
import { NovaPoshtaFields } from "./NovaPoshtaFields";

export function DeliveryChoice() {
  const { values } = useFormikContext<CheckoutValues>();
  return (
    <>
      <div className="space-y-1 text-sm">
        <span className="mb-1 block">
          Спосіб доставки <span style={{ color: "#c0392b" }}>*</span>
        </span>
        <label className="flex items-center gap-2" htmlFor="pickup">
          <Field id="pickup" name="deliveryType" type="radio" value="pickup" />
          Самовивоз
        </label>
        <label className="flex items-center gap-2" htmlFor="novaposhta">
          <Field
            id="novaposhta"
            name="deliveryType"
            type="radio"
            value="novaposhta"
          />
          Нова пошта
        </label>
      </div>

      {values.deliveryType === "novaposhta" && <NovaPoshtaFields />}
    </>
  );
}
