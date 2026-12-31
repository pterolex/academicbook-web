"use client";

import { Form, Formik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ErrorNotice } from "@/components/ErrorNotice";
import { FocusFirstError } from "@/components/FocusFirstError";
import { FormField } from "@/components/FormField";
import { useFreshCart } from "@/hooks/useFreshCart";
import { usePlaceOrder } from "@/hooks/usePlaceOrder";
import { submitWithStatus } from "@/lib/submit-with-status";
import { useAuth } from "@/store/auth";
import { hasShortage, useCart } from "@/store/cart";
import { CreateAccountFields } from "./CreateAccountFields";
import {
  type CheckoutValues,
  checkoutSchema,
  initialCheckoutValues,
  toOrderDetails,
} from "./checkout-form";
import { DeliveryChoice } from "./DeliveryChoice";
import { OrderAccepted } from "./OrderAccepted";
import { OrderSummary } from "./OrderSummary";

export function CheckoutClient() {
  const isEmpty = useCart((s) => s.items.length === 0);
  const short = useCart(hasShortage);
  const user = useAuth((s) => s.user);
  const formOwner = useAuth((s) => s.user?.id ?? s.expiredUserId);
  const { pricesChanged } = useFreshCart();
  const placeOrder = usePlaceOrder();
  const router = useRouter();
  const [placedCode, setPlacedCode] = useState<string | null>(null);

  // Before the check for an empty cart: placing the order empties it.
  if (placedCode) {
    return <OrderAccepted code={placedCode} />;
  }

  if (isEmpty) {
    return (
      <p>
        Кошик порожній. <Link href="/">Повернутись до каталогу</Link>. Якщо
        маєте питання, <Link href="/contacts">зв’яжіться з магазином</Link>.
      </p>
    );
  }

  return (
    <Formik<CheckoutValues>
      initialValues={initialCheckoutValues(user)}
      // Another tab can sign out or switch accounts. Start over then, so that one
      // person's details do not stay in the form for the next. If the session only
      // ran out, the API refuses the order: keep the details and show the reason.
      key={formOwner}
      onSubmit={submitWithStatus(async (values) => {
        const code = await placeOrder(toOrderDetails(values, user !== null));
        setPlacedCode(code);
        router.push(`/checkout/success?code=${code}`);
      })}
      validationSchema={checkoutSchema}
    >
      {({ isSubmitting, status }) => (
        <Form className="max-w-2xl space-y-4">
          <h1 className="text-xl">Оформлення замовлення</h1>
          <FocusFirstError />
          {short && (
            <p className="text-red-600 text-sm" role="status">
              Деяких книг немає в потрібній кількості.{" "}
              <Link href="/cart">Змініть кошик</Link>, щоб оформити замовлення.
            </p>
          )}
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

          <DeliveryChoice />
          <FormField label="Примітки" name="notes" textarea />

          {!user && <CreateAccountFields />}
          <OrderSummary pricesChanged={pricesChanged} />
          {status && <ErrorNotice message={status} />}
          <button
            className="ab-btn-primary"
            disabled={isSubmitting || short}
            type="submit"
          >
            {isSubmitting ? "Відправлення…" : "Підтвердити замовлення"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
