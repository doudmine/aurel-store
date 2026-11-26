import { useState } from "react";

import { Container } from "~/components/ui/Container";
import { Button } from "~/components/ui/Button";
import { Input } from "~/components/ui/Input";
import { Select } from "~/components/ui/Select";

export function meta() {
  return [{ title: "Contact — AUREL" }];
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <p className="aurel-eyebrow mb-6">Contact & support</p>
        <h1 className="text-page max-w-[18ch]">We are here to help.</h1>

        <div className="mt-16 grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl">Before you write</h2>
            <p className="mt-5 max-w-[44ch] text-muted">
              This is a demonstration storefront. No messages are delivered and
              no orders are processed. The answers below describe the
              information a real support team would need.
            </p>
            <dl className="mt-12 flex flex-col gap-8 border-t border-line pt-8 text-sm">
              <div>
                <dt className="aurel-eyebrow mb-2">Product guidance</dt>
                <dd className="text-muted">
                  Include the model, your room size and the equipment you already own.
                </dd>
              </div>
              <div>
                <dt className="aurel-eyebrow mb-2">Orders</dt>
                <dd className="text-muted">
                  Demo checkouts do not create an order or a payment record.
                </dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {sent ? (
              <p
                role="status"
                className="border border-line p-8 text-sm text-muted"
              >
                Thank you. This demonstration form does not send messages.
              </p>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
                className="flex flex-col gap-6"
              >
                <Input label="Name" name="name" required autoComplete="name" />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                />
                <Select
                  label="Subject"
                  name="subject"
                  options={[
                    { value: "product", label: "Product guidance" },
                    { value: "order", label: "An order" },
                    { value: "other", label: "Something else" },
                  ]}
                />
                <label className="flex flex-col gap-2">
                  <span className="aurel-eyebrow">Message</span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="border border-line bg-transparent p-4 text-sm focus:border-accent focus:outline-none"
                  />
                </label>
                <Button type="submit" className="w-fit">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
