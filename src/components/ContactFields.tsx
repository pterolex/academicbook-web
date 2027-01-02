import { FormField } from "./FormField";

// Who the customer is and how to reach them, for a Formik form with ContactValues.
// The e-mail is always required; `required` adds the name, surname and phone.
export function ContactFields({ required = false }: { required?: boolean }) {
  return (
    <>
      <FormField
        autoComplete="family-name"
        label="Прізвище"
        name="surname"
        required={required}
      />
      <FormField
        autoComplete="given-name"
        label="Ім'я"
        name="name"
        required={required}
      />
      <FormField
        autoComplete="additional-name"
        label="По батькові"
        name="fatherName"
      />
      <FormField
        autoComplete="email"
        label="E-mail"
        name="email"
        required
        type="email"
      />
      <FormField
        autoComplete="tel"
        label="Телефон"
        name="phone"
        required={required}
        type="tel"
      />
    </>
  );
}
