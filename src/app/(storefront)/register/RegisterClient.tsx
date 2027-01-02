"use client";
import { Form, Formik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { object } from "yup";
import { ContactFields } from "@/components/ContactFields";
import { ErrorNotice } from "@/components/ErrorNotice";
import { FormField } from "@/components/FormField";
import { useRegister } from "@/hooks/useRegister";
import {
  type ContactValues,
  emailSchema,
  fatherNameSchema,
  nameSchema,
  passwordSchema,
  phoneSchema,
} from "@/lib/contact-form";
import { submitWithStatus } from "@/lib/submit-with-status";

const Schema = object({
  name: nameSchema,
  surname: nameSchema,
  fatherName: fatherNameSchema,
  email: emailSchema,
  phone: phoneSchema,
  password: passwordSchema,
});

interface Values extends ContactValues {
  password: string;
}

export function RegisterClient() {
  const register = useRegister();
  const router = useRouter();

  return (
    <Formik<Values>
      initialValues={{
        name: "",
        surname: "",
        fatherName: "",
        email: "",
        phone: "",
        password: "",
      }}
      onSubmit={submitWithStatus(async (values) => {
        await register(values);
        router.push("/account");
      })}
      validationSchema={Schema}
    >
      {({ isSubmitting, status }) => (
        <Form className="max-w-md space-y-3">
          <h1 className="text-xl">Реєстрація</h1>
          {status && <ErrorNotice message={status} />}
          <ContactFields />
          <FormField
            autoComplete="new-password"
            label="Пароль (мін. 8)"
            name="password"
            required
            type="password"
          />
          <button
            className="ab-btn-primary"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Створення…" : "Створити акаунт"}
          </button>
          <p className="text-sm">
            Вже маєте акаунт? <Link href="/login">Увійти</Link>
          </p>
        </Form>
      )}
    </Formik>
  );
}
