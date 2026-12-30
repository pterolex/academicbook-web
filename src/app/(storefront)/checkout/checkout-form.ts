import { boolean, object, string } from "yup";
import type { OrderDetails } from "@/hooks/usePlaceOrder";
import type { DeliveryType } from "@/lib/ApiClient";
import type { SessionUser } from "@/store/auth";
import {
  type NovaPoshtaValues,
  novaPoshtaInitial,
  novaPoshtaSchema,
} from "./NovaPoshtaFields";

export interface CheckoutValues extends NovaPoshtaValues {
  createAccount: boolean;
  deliveryType: DeliveryType;
  email: string;
  fatherName: string;
  name: string;
  notes: string;
  password: string;
  phone: string;
  surname: string;
}

// The same rules as in the API: 10 to 15 digits with common separators.
const PHONE = /^\s*\+?(?:[\s()-]*\d){10,15}\s*$/;

const nameSchema = string()
  .trim()
  .min(2, "Мін. 2 літери")
  .required("Обов'язково");

export const checkoutSchema = object({
  name: nameSchema,
  surname: nameSchema,
  fatherName: string().max(120),
  email: string().email("Невірний e-mail").required("Обов'язково"),
  phone: string()
    .matches(PHONE, "Введіть номер повністю, наприклад 050 123 45 67")
    .required("Обов'язково"),
  deliveryType: string()
    .oneOf(["pickup", "novaposhta"])
    .required("Обов'язково"),
  ...novaPoshtaSchema,
  notes: string().max(500),
  createAccount: boolean(),
  password: string().when("createAccount", ([createAccount], s) =>
    createAccount
      ? s.min(8, "Мін. 8 символів").required("Обов'язково")
      : s.notRequired()
  ),
});

// Leaves out the fields that do not apply to the chosen options.
export function toOrderDetails(
  values: CheckoutValues,
  signedIn: boolean
): OrderDetails {
  return {
    name: values.name,
    surname: values.surname,
    fatherName: values.fatherName || undefined,
    email: values.email,
    phone: values.phone,
    deliveryType: values.deliveryType,
    ...(values.deliveryType === "novaposhta" && {
      city: values.city,
      cityRef: values.cityRef || undefined,
      warehouse: values.warehouse,
      warehouseRef: values.warehouseRef || undefined,
    }),
    notes: values.notes || undefined,
    createAccountPassword:
      !signedIn && values.createAccount ? values.password : undefined,
  };
}

export function initialCheckoutValues(
  user: SessionUser | null
): CheckoutValues {
  return {
    name: user?.name ?? "",
    surname: user?.surname ?? "",
    fatherName: user?.fatherName ?? "",
    email: user?.email ?? "",
    phone: "",
    deliveryType: "pickup",
    ...novaPoshtaInitial,
    notes: "",
    createAccount: false,
    password: "",
  };
}
