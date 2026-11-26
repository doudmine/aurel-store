export type CheckoutValues = {
  name: string;
  email: string;
  address: string;
  city: string;
  postcode: string;
};

export type CheckoutErrors = Partial<Record<keyof CheckoutValues, string>>;

export function validateCheckout(values: CheckoutValues): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.address.trim().length < 5) {
    errors.address = "Please enter a delivery address.";
  }
  if (values.city.trim().length < 2) {
    errors.city = "Please enter a city.";
  }
  if (values.postcode.trim().length < 3) {
    errors.postcode = "Please enter a postcode.";
  }

  return errors;
}

/** Local, non-payment order reference for the demonstration checkout. */
export function createOrderReference(): string {
  return `AUR-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}
