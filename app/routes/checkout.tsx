import { Form, data, redirect, useActionData } from "react-router";

import type { Route } from "./+types/checkout";
import {
  createOrderReference,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutValues,
} from "~/commerce/services/checkout-validation";
import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { Button } from "~/components/ui/Button";
import { Input } from "~/components/ui/Input";
import { Price } from "~/components/commerce/Price";
import { useCart } from "~/hooks/useCart";

export function meta() {
  return [{ title: "Checkout — AUREL" }];
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const values: CheckoutValues = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    address: String(form.get("address") ?? ""),
    city: String(form.get("city") ?? ""),
    postcode: String(form.get("postcode") ?? ""),
  };

  const errors = validateCheckout(values);
  if (Object.keys(errors).length > 0) {
    return data({ errors, values }, { status: 400 });
  }

  let itemCount = 0;
  try {
    const items = JSON.parse(String(form.get("cart") ?? "[]"));
    itemCount = Array.isArray(items) ? items.length : 0;
  } catch {
    itemCount = 0;
  }

  if (itemCount === 0) {
    return data(
      {
        errors: {},
        values,
        formError: "Add at least one product to your cart before checking out.",
      },
      { status: 400 },
    );
  }

  const reference = createOrderReference();
  const query = new URLSearchParams({
    ref: reference,
    items: String(itemCount),
  });
  return redirect(`/checkout/confirmation?${query.toString()}`);
}

type CheckoutActionData = {
  errors: CheckoutErrors;
  values: CheckoutValues;
  formError?: string;
};

export default function Checkout() {
  const { lines, subtotal, totalQuantity } = useCart();
  const actionData = useActionData() as CheckoutActionData | undefined;
  const errors: CheckoutErrors = actionData?.errors ?? {};
  const values: Partial<CheckoutValues> = actionData?.values ?? {};

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs
          items={[{ label: "Home", to: "/" }, { label: "Checkout" }]}
        />
        <header className="mt-12">
          <p className="aurel-eyebrow mb-6">Checkout simulation</p>
          <h1 className="text-page max-w-[18ch]">A demonstration order.</h1>
          <p className="mt-6 max-w-[56ch] text-muted">
            No payment is taken and no real order is placed. Submitting this
            form generates a local reference so the confirmation flow can be
            explored.
          </p>
        </header>

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <Form method="post" className="flex flex-col gap-6 lg:col-span-7">
            <input
              type="hidden"
              name="cart"
              value={JSON.stringify(
                lines.map((line) => ({
                  handle: line.productHandle,
                  variantId: line.variantId,
                  quantity: line.quantity,
                })),
              )}
            />
            <Input
              label="Full name"
              name="name"
              autoComplete="name"
              defaultValue={values.name ?? ""}
              error={errors.name}
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={values.email ?? ""}
              error={errors.email}
              required
            />
            <Input
              label="Address"
              name="address"
              autoComplete="street-address"
              defaultValue={values.address ?? ""}
              error={errors.address}
              required
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <Input
                label="City"
                name="city"
                autoComplete="address-level2"
                defaultValue={values.city ?? ""}
                error={errors.city}
                required
              />
              <Input
                label="Postcode"
                name="postcode"
                autoComplete="postal-code"
                defaultValue={values.postcode ?? ""}
                error={errors.postcode}
                required
              />
            </div>
            {actionData?.formError ? (
              <p role="alert" className="text-sm text-accent">
                {actionData.formError}
              </p>
            ) : null}
            <Button type="submit" size="lg" className="w-fit" disabled={lines.length === 0}>
              Place demonstration order
            </Button>
          </Form>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-line p-6">
              <h2 className="font-display text-xl">Order summary</h2>
              <ul className="mt-6 flex flex-col gap-3 border-b border-line pb-6 text-sm">
                {lines.length === 0 ? (
                  <li className="text-muted">Your cart is empty.</li>
                ) : (
                  lines.map((line) => (
                    <li key={line.id} className="flex justify-between gap-4">
                      <span className="text-muted">
                        {line.title} × {line.quantity}
                      </span>
                      <span>
                        <Price
                          amount={line.unitPrice.amount * line.quantity}
                          currencyCode={line.unitPrice.currencyCode}
                        />
                      </span>
                    </li>
                  ))
                )}
              </ul>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span>{totalQuantity} items</span>
                <Price
                  amount={subtotal.amount}
                  currencyCode={subtotal.currencyCode}
                  className="font-medium"
                />
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
