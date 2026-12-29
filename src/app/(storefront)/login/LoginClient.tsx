"use client";
import { Form, Formik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { object, string } from "yup";
import { FormField } from "@/components/FormField";
import { useApi } from "@/hooks/useApi";
import { errorMessage } from "@/lib/error-message";
import { useAuth } from "@/store/auth";

const Schema = object({
  email: string().email("Невірний e-mail").required("Обов'язково"),
  password: string().min(8, "Мін. 8 символів").required("Обов'язково"),
});

interface Values {
  email: string;
  password: string;
}

export function LoginClient() {
  const setAuth = useAuth((s) => s.set);
  const api = useApi();
  const router = useRouter();
  const { executeRecaptcha } = useGoogleReCaptcha();

  return (
    <Formik<Values>
      initialValues={{ email: "", password: "" }}
      onSubmit={async (values, helpers) => {
        helpers.setStatus(null);
        try {
          const recaptchaToken = executeRecaptcha
            ? await executeRecaptcha("login")
            : "";
          const { accessToken, user } = await api.auth.login({
            ...values,
            recaptchaToken,
          });
          setAuth({ accessToken, user });
          router.push("/account");
        } catch (e) {
          helpers.setStatus(errorMessage(e));
        }
      }}
      validationSchema={Schema}
    >
      {({ isSubmitting, status }) => (
        <Form className="max-w-md space-y-3">
          <h1 className="text-xl">Вхід</h1>
          {status && (
            <div role="alert" style={{ color: "#c0392b" }}>
              {status}
            </div>
          )}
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
