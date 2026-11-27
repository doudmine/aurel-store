import type { Route } from "./+types/collections._index";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { CollectionCard } from "~/components/editorial/CollectionCard";
import { Reveal } from "~/components/motion/Reveal";

export function meta() {
  return [{ title: "Collections — AUREL" }];
}

export async function loader({ context }: Route.LoaderArgs) {
  const { collections: collectionService } =
    servicesFor(context.get(storefrontContext));
  const collections = await collectionService.list();
  return {
    collections: collections.map((collection) => ({
      handle: collection.handle,
      title: collection.title,
      description: collection.description,
      productCount: collection.productCount,
      image: collection.image?.url ?? null,
    })),
  };
}

export default function CollectionsIndex({ loaderData }: Route.ComponentProps) {
  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Collections" }]} />
        <header className="mt-12 max-w-[20ch]">
          <p className="aurel-eyebrow mb-6">Collections</p>
          <h1 className="text-page">Six ways to begin.</h1>
        </header>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loaderData.collections.map((collection, index) => (
            <Reveal key={collection.handle} delay={index * 0.06}>
              <CollectionCard
                handle={collection.handle}
                title={collection.title}
                description={collection.description}
                index={index}
                image={
                  collection.image
                    ? { src: collection.image, alt: collection.title }
                    : undefined
                }
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
