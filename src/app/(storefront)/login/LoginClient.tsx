"use client";
import { Form, Formik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { object } from "yup";
import { ErrorNotice } from "@/components/ErrorNotice";
import { FormField } from "@/components/FormField";
import { useLogin } from "@/hooks/useLogin";
import { emailSchema, passwordSchema } from "@/lib/contact-form";
import { submitWithStatus } from "@/lib/submit-with-status";

const Schema = object({
  email: emailSchema,
  password: passwordSchema,
});

interface Values {
  email: string;
  password: string;
}

export function LoginClient() {
  const login = useLogin();
  const router = useRouter();

  return (
    <Formik<Values>
      initialValues={{ email: "", password: "" }}
      onSubmit={submitWithStatus(async (values) => {
        await login(values);
        router.push("/account");
      })}
      validationSchema={Schema}
    >
      {({ isSubmitting, status }) => (
        <Form className="max-w-md space-y-3">
          <h1 className="text-xl">Вхід</h1>
          {status && <ErrorNotice message={status} />}
          <FormField
            autoComplete="email"
            label="E-mail"
            name="email"
            required
            type="email"
          />
          <FormField
            autoComplete="current-password"
            label="Пароль"
            name="password"
            required
            type="password"
          />
          <button
            className="ab-btn-primary"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Вхід…" : "Увійти"}
          </button>
          <p className="text-sm">
            Немає акаунту? <Link href="/register">Зареєструватись</Link>
          </p>
        </Form>
      )}
    </Formik>
  );
}
