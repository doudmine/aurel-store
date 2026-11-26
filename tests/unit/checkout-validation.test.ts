import { describe, expect, it } from "vitest";

import {
  createOrderReference,
  validateCheckout,
  type CheckoutValues,
} from "~/commerce/services/checkout-validation";

const valid: CheckoutValues = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  address: "12 Listening Lane",
  city: "London",
  postcode: "NW1 2AB",
};

describe("validateCheckout", () => {
  it("accepts a complete form", () => {
    expect(validateCheckout(valid)).toEqual({});
  });

  it("reports each invalid field", () => {
    const errors = validateCheckout({
      name: "A",
      email: "not-an-email",
      address: "",
      city: "",
      postcode: "",
    });

    expect(Object.keys(errors)).toEqual([
      "name",
      "email",
      "address",
      "city",
      "postcode",
    ]);
  });
});

describe("createOrderReference", () => {
  it("produces a prefixed, unique-looking reference", () => {
    expect(createOrderReference()).toMatch(/^AUR-[A-Z0-9]+$/);
  });
});
