import { string } from "yup";

export interface ContactValues {
  email: string;
  fatherName: string;
  name: string;
  phone: string;
  surname: string;
}

// The same rules as in the API: 10 to 15 digits with common separators.
const PHONE = /^(?:\s*\+)?(?:[\s()-]*\d){10,15}\s*$/;

// One set of rules for every form, so that details saved at registration are valid
// at checkout. Formik passes an empty field as undefined, which the name and phone
// rules accept; add `required` where the field must be filled in.
const anyNameSchema = string().trim().max(120, "Макс. 120 символів");

// Name or surname.
export const nameSchema = anyNameSchema.min(2, "Мін. 2 літери");

export const fatherNameSchema = anyNameSchema;

export const phoneSchema = string().matches(
  PHONE,
  "Введіть номер повністю, наприклад 050 123 45 67"
);

export const emailSchema = string()
  .email("Невірний e-mail")
  .required("Обов'язково");

export const passwordSchema = string()
  .min(8, "Мін. 8 символів")
  .required("Обов'язково");
