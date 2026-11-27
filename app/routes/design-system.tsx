import { useState } from "react";

import type { Route } from "./+types/design-system";
import { runtimeEnvContext } from "~/lib/runtime-env";
import { Container } from "~/components/ui/Container";
import { Button } from "~/components/ui/Button";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { Input } from "~/components/ui/Input";
import { Select } from "~/components/ui/Select";
import { Badge } from "~/components/ui/Badge";
import { Skeleton } from "~/components/ui/Skeleton";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { Drawer } from "~/components/ui/Drawer";
import { Modal } from "~/components/ui/Modal";
import { ProductCard } from "~/components/commerce/ProductCard";
import { CollectionCard } from "~/components/editorial/CollectionCard";
import { EditorialCard } from "~/components/editorial/EditorialCard";

export function loader({ context }: Route.LoaderArgs) {
  if (context.get(runtimeEnvContext)?.mode === "production") {
    throw new Response("Not Found", { status: 404 });
  }
  return null;
}

const sampleProduct = {
  handle: "sample-speaker",
  title: "Reference Monitor One",
  vendor: "AUREL Audio",
  price: "$1,299",
  available: true,
  badge: "Featured",
  image: {
    src: "https://cdn.shopify.com/s/files/1/1103/1206/3345/files/c31290d54b80dcddd9ebd74f132b18ac.jpg?v=1795754801",
    alt: "Studio monitor photographed in a listening room",
    width: 768,
    height: 1344,
  },
  hoverImage: {
    src: "https://cdn.shopify.com/s/files/1/1103/1206/3345/files/87689493-35d7-461c-beb9-cd0763e1b5f8.jpg?v=1795754802",
    alt: "",
  },
};

const swatches = [
  { name: "Canvas", variable: "--aurel-canvas" },
  { name: "Surface", variable: "--aurel-surface" },
  { name: "Ink", variable: "--aurel-ink" },
  { name: "Muted", variable: "--aurel-ink-muted" },
  { name: "Accent", variable: "--aurel-accent" },
  { name: "Dark", variable: "--aurel-dark" },
  { name: "Dark surface", variable: "--aurel-dark-surface" },
];

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-14">
      <h2 className="aurel-eyebrow mb-8">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystem() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main id="main" className="bg-canvas text-ink">
      <Container className="py-20">
        <p className="aurel-eyebrow mb-4">AUREL — Internal</p>
        <h1 className="text-page max-w-[16ch]">Design system</h1>
        <p className="mt-6 max-w-[60ch] text-muted">
          A live inventory of the foundation primitives. This route is only
          available in development.
        </p>

        <Group title="Typography">
          <div className="flex flex-col gap-8">
            <p className="text-display">Display / 88–120</p>
            <p className="text-section">Section / 48–64</p>
            <p className="text-page">Page / 48–72</p>
            <p className="text-product">Product / 22–32</p>
            <p className="text-body">Body / 15–17</p>
            <p className="aurel-eyebrow">Technical label / 11–13</p>
          </div>
        </Group>

        <Group title="Colour tokens">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {swatches.map((swatch) => (
              <div key={swatch.variable} className="flex flex-col gap-3">
                <div
                  className="aspect-square border border-line"
                  style={{ background: `var(${swatch.variable})` }}
                />
                <p className="text-xs">{swatch.name}</p>
              </div>
            ))}
          </div>
        </Group>

        <Group title="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button size="sm" variant="secondary">
              Small
            </Button>
            <Button size="lg">Large</Button>
            <ButtonLink to="/products" variant="secondary">
              As link
            </ButtonLink>
          </div>
          <div data-theme="dark" className="mt-6 flex flex-wrap gap-4 bg-dark p-6">
            <Button variant="inverse">Inverse</Button>
            <ButtonLink to="/products" variant="inverse">
              Inverse link
            </ButtonLink>
          </div>
        </Group>

        <Group title="Form controls">
          <div className="grid max-w-3xl gap-6 md:grid-cols-2">
            <Input label="Model" placeholder="Reference Monitor One" />
            <Input
              label="Serial number"
              hint="Found on the rear panel"
              error="Serial number is required"
            />
            <Select
              label="Sort by"
              options={[
                { value: "featured", label: "Featured" },
                { value: "price-asc", label: "Price: low to high" },
                { value: "price-desc", label: "Price: high to low" },
              ]}
            />
            <Input label="Search" placeholder="Search the catalogue" />
          </div>
        </Group>

        <Group title="Small components">
          <div className="flex flex-wrap items-center gap-4">
            <Badge>New</Badge>
            <Badge variant="accent">Featured</Badge>
            <Badge variant="outline">Sample data</Badge>
          </div>
          <div className="mt-8 max-w-xs space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Breadcrumbs
            className="mt-8"
            items={[
              { label: "Home", to: "/" },
              { label: "Products", to: "/products" },
              { label: "Loudspeakers" },
            ]}
          />
        </Group>

        <Group title="Cards">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <ProductCard product={sampleProduct} />
            <CollectionCard
              handle="loudspeakers"
              title="Loudspeakers"
              description="Acoustic projection systems for deep listening."
              index={0}
              image={{
                src: "https://cdn.shopify.com/s/files/1/0926/4031/3366/files/6f0dd36c62b10531563dca35e6f4e6b8.png?v=12879924",
                alt: "A high-fidelity loudspeaker",
              }}
            />
            <EditorialCard
              to="/journal/room-acoustics"
              title="The room is a component."
              excerpt="Why the space around your system matters as much as the system itself."
              category="Journal"
              readingTime="6 min"
            />
            <EditorialCard
              to="/guides/listening-room"
              title="Building a first system."
              excerpt="A measured approach to pairing sources, amplification and loudspeakers."
              category="Guide"
              readingTime="9 min"
            />
          </div>
        </Group>

        <Group title="Overlays">
          <div className="flex flex-wrap gap-4">
            <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
              Open drawer
            </Button>
            <Button variant="secondary" onClick={() => setModalOpen(true)}>
              Open modal
            </Button>
          </div>
          <Drawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            title="Cart"
          >
            <p className="text-muted">
              The cart drawer will be wired to the commerce store in Phase 5.
            </p>
          </Drawer>
          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="A focused interruption"
          >
            <p className="text-muted">
              Modals use the same focus-trapping primitive as drawers.
            </p>
          </Modal>
        </Group>
      </Container>
    </main>
  );
}
