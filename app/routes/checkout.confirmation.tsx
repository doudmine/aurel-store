import { useEffect } from "react";
import { Link } from "react-router";

import type { Route } from "./+types/checkout.confirmation";
import { Container } from "~/components/ui/Container";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { useCartStore } from "~/store/cart";

export function meta() {
  return [{ title: "Order confirmation — AUREL" }];
}

export function loader({ request }: Route.LoaderArgs) {
  const params = new URL(request.url).searchParams;
  return {
    reference: params.get("ref") ?? "—",
    itemCount: Number.parseInt(params.get("items") ?? "0", 10) || 0,
  };
}

export default function CheckoutConfirmation({
  loaderData,
}: Route.ComponentProps) {
  useEffect(() => {
    // The demonstration order is complete; clear the local cart state.
    useCartStore.getState().clear();
  }, []);

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-20 md:py-32">
        <p className="aurel-eyebrow mb-6">Order confirmation</p>
        <h1 className="text-page max-w-[18ch]">Thank you for listening.</h1>
        <p className="mt-8 max-w-[56ch] text-muted">
          This is a simulated confirmation. No payment was taken, no order was
          placed and no email was sent.
        </p>

        <dl className="mt-14 grid max-w-xl gap-6 border-y border-line py-8 sm:grid-cols-2">
          <div>
            <dt className="aurel-eyebrow mb-2">Demo reference</dt>
            <dd className="font-display text-xl">{loaderData.reference}</dd>
          </div>
          <div>
            <dt className="aurel-eyebrow mb-2">Items</dt>
            <dd className="font-display text-xl">{loaderData.itemCount}</dd>
          </div>
        </dl>

        <div className="mt-12 flex flex-wrap gap-6">
          <ButtonLink to="/products">Continue exploring</ButtonLink>
          <Link
            to="/journal"
            className="border-b border-line pb-1 text-sm transition-colors hover:text-accent"
          >
            Read the journal
          </Link>
        </div>
      </Container>
    </section>
  );
}
