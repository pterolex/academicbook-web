import { boolean, object, string } from "yup";
import type { OrderDetails } from "@/hooks/usePlaceOrder";
import type { DeliveryType, SessionUser } from "@/lib/ApiClient";
import {
  type ContactValues,
  emailSchema,
  fatherNameSchema,
  nameSchema,
  passwordSchema,
  phoneSchema,
} from "@/lib/contact-form";
import {
  type NovaPoshtaValues,
  novaPoshtaInitial,
  novaPoshtaSchema,
} from "./nova-poshta-form";

export interface CheckoutValues extends ContactValues, NovaPoshtaValues {
  createAccount: boolean;
  deliveryType: DeliveryType;
  notes: string;
  password: string;
}

export const checkoutSchema = object({
  name: nameSchema.required("Обов'язково"),
  surname: nameSchema.required("Обов'язково"),
  fatherName: fatherNameSchema,
  email: emailSchema,
  phone: phoneSchema.required("Обов'язково"),
  deliveryType: string()
    .oneOf(["pickup", "novaposhta"])
    .required("Обов'язково"),
  ...novaPoshtaSchema,
  notes: string().max(500),
  createAccount: boolean(),
  password: string().when("createAccount", ([createAccount], s) =>
    createAccount ? passwordSchema : s.notRequired()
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
    phone: user?.phone ?? "",
    deliveryType: "pickup",
    ...novaPoshtaInitial,
    notes: "",
    createAccount: false,
    password: "",
  };
}
