"use client";
import { Form, Formik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { object, string } from "yup";
import { ErrorNotice } from "@/components/ErrorNotice";
import { FormField } from "@/components/FormField";
import { useRegister } from "@/hooks/useRegister";
import { submitWithStatus } from "@/lib/submit-with-status";

const Schema = object({
  name: string().max(120),
  surname: string().max(120),
  fatherName: string().max(120),
  email: string().email("Невірний e-mail").required("Обов'язково"),
  phone: string().max(40),
  password: string().min(8, "Мін. 8 символів").required("Обов'язково"),
});

interface Values {
  email: string;
  fatherName: string;
  name: string;
  password: string;
  phone: string;
  surname: string;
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
          <FormField
            autoComplete="family-name"
            label="Прізвище"
            name="surname"
          />
          <FormField autoComplete="given-name" label="Ім'я" name="name" />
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
            type="tel"
          />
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
