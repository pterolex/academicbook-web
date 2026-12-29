"use client";

import { Field, Form, Formik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { boolean, object, string } from "yup";
import { FocusFirstError } from "@/components/FocusFirstError";
import { FormField } from "@/components/FormField";
import { useApi } from "@/hooks/useApi";
import { errorMessage } from "@/lib/error-message";
import { useAuth } from "@/store/auth";
import { useCart } from "@/store/cart";
import {
  NovaPoshtaFields,
  type NovaPoshtaValues,
  novaPoshtaInitial,
  novaPoshtaSchema,
} from "./NovaPoshtaFields";

type DeliveryType = "pickup" | "novaposhta";

interface Values extends NovaPoshtaValues {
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

const Schema = object({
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

export function CheckoutClient() {
  const items = useCart((s) => s.items);
  const subtotal = useCart((s) => s.subtotal());
  const clear = useCart((s) => s.clear);
  const user = useAuth((s) => s.user);
  const api = useApi();
  const router = useRouter();
  const { executeRecaptcha } = useGoogleReCaptcha();

  if (items.length === 0) {
    return (
      <p>
        Кошик порожній. <Link href="/">Повернутись до каталогу</Link>. Якщо
        маєте питання, <Link href="/contacts">зв’яжіться з магазином</Link>.
      </p>
    );
  }

  const initial: Values = {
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

  return (
    <Formik<Values>
      initialValues={initial}
      onSubmit={async (values, helpers) => {
        helpers.setStatus(null);
        try {
          const recaptchaToken = executeRecaptcha
            ? await executeRecaptcha("checkout")
            : "";
          const order = await api.orders.create({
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
              !user && values.createAccount ? values.password : undefined,
            items: items.map((i) => ({ code: i.code, qty: i.qty })),
            recaptchaToken,
          });
          clear();
          router.push(`/checkout/success?code=${order.code}`);
        } catch (e) {
          helpers.setStatus(errorMessage(e));
        }
      }}
      validationSchema={Schema}
    >
      {({ isSubmitting, status, values }) => (
        <Form className="max-w-2xl space-y-4">
          <h1 className="text-xl">Оформлення замовлення</h1>
          <FocusFirstError />
          <FormField
            autoComplete="family-name"
            label="Прізвище"
            name="surname"
            required
          />
          <FormField
            autoComplete="given-name"
            label="Ім'я"
            name="name"
            required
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
            required
            type="tel"
          />

          <div className="space-y-1 text-sm">
            <span className="mb-1 block">
              Спосіб доставки <span style={{ color: "#c0392b" }}>*</span>
            </span>
            <label className="flex items-center gap-2" htmlFor="pickup">
              <Field
                id="pickup"
                name="deliveryType"
                type="radio"
                value="pickup"
              />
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

          <FormField label="Примітки" name="notes" textarea />

          {!user && (
            <div
              className="space-y-2 border p-3 text-sm"
              style={{
                borderColor: "var(--ab-border)",
                background: "var(--ab-bg-alt)",
              }}
            >
              <label
                className="flex items-center gap-2"
                htmlFor="createAccount"
              >
                <Field
                  id="createAccount"
                  name="createAccount"
                  type="checkbox"
                />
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
          )}

          <div
            className="border p-3"
            style={{
              borderColor: "var(--ab-border)",
              background: "var(--ab-paper)",
            }}
          >
            <div className="mb-1 flex justify-between gap-3">
              <span className="font-semibold">Замовлення</span>
              <Link className="text-sm" href="/cart">
                Змінити кошик
              </Link>
            </div>
            <ul className="space-y-1 text-sm">
              {items.map((i) => (
                <li key={i.code}>
                  {i.titleUa} × {i.qty} = {(i.price * i.qty).toFixed(2)} ₴
                </li>
              ))}
            </ul>
            <div className="mt-2 font-semibold">
              Разом: {subtotal.toFixed(2)} ₴
            </div>
          </div>

          {status && (
            <div
              className="border p-2 text-sm"
              role="alert"
              style={{ borderColor: "#c0392b", color: "#c0392b" }}
            >
              {status}
            </div>
          )}
          <button
            className="ab-btn-primary"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Відправлення…" : "Підтвердити замовлення"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
