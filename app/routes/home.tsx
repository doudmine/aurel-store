import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import type { Route } from "./+types/home";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { brands } from "~/commerce/adapters/local/catalog-overlay";
import { articles } from "~/data/editorial";
import { Container } from "~/components/ui/Container";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { HeroSection } from "~/components/editorial/HeroSection";
import { BrandMarquee } from "~/components/editorial/BrandMarquee";
import { CollectionCard } from "~/components/editorial/CollectionCard";
import { EditorialCard } from "~/components/editorial/EditorialCard";
import { Newsletter } from "~/components/editorial/Newsletter";
import { Reveal } from "~/components/motion/Reveal";
import { MaskReveal } from "~/components/motion/MaskReveal";
import { Parallax } from "~/components/motion/Parallax";
import { ProductGrid } from "~/components/commerce/ProductGrid";
import { toProductCardData } from "~/lib/product-view";
import { brand } from "~/data/brand";

export function meta() {
  return [
    { title: `${brand.name} — ${brand.tagline}` },
    { name: "description", content: brand.description },
  ];
}

export async function loader({ context }: Route.LoaderArgs) {
  const { products: productService, collections: collectionService } =
    servicesFor(context.get(storefrontContext));
  const [collections, featured] = await Promise.all([
    collectionService.list(),
    productService.list({ first: 8 }),
  ]);

  return {
    collections: collections.slice(0, 3).map((collection) => ({
      handle: collection.handle,
      title: collection.title,
      description: collection.description,
      image: collection.image?.url ?? null,
    })),
    products: featured.items.slice(0, 4).map(toProductCardData),
    heroImage: featured.items[0]?.images[0]
      ? {
          src: featured.items[0].images[0].url,
          alt: featured.items[0].images[0].altText ?? featured.items[0].title,
        }
      : null,
    brands: brands.slice(0, 6),
    articles: articles.slice(0, 3).map((article) => ({
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      category: article.category,
      readingTime: article.readingTime,
    })),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { collections, products, heroImage, brands: featuredBrands, articles: stories } = loaderData;

  return (
    <>
      <HeroSection
        eyebrow={brand.tagline}
        title={
          <>
            Sound,
            <br />
            considered.
          </>
        }
        description={brand.description}
        primaryAction={{ label: "Explore the catalogue →", to: "/products" }}
        secondaryAction={{ label: "Build a system ↗", to: "/build" }}
      />

      <section className="bg-canvas text-ink">
        <Container className="py-24 md:py-32">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionHeading eyebrow="The house" title="Precision you can hear." />
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <p className="max-w-[58ch] text-muted">
                AUREL brings together high-fidelity engineering and a quiet,
                architectural approach to design. Every component is chosen for
                what it reveals — not what it declares.
              </p>
              <p className="mt-6 max-w-[58ch] text-muted">
                Products, prices and availability come from the connected
                Shopify store, while the editorial pages remain independent.
              </p>
              <Link
                to="/about"
                className="mt-10 inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
              >
                Our philosophy
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {heroImage ? (
        <section className="bg-canvas text-ink">
          <Container className="pb-24 md:pb-32">
            <MaskReveal className="relative aspect-[16/9] w-full bg-surface md:aspect-[21/9]">
              <Parallax src={heroImage.src} alt={heroImage.alt} />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
                <p className="aurel-eyebrow !text-ink">The object</p>
                <p className="mt-3 max-w-[22ch] font-display text-3xl text-ink md:text-section">
                  Form follows listening.
                </p>
              </div>
            </MaskReveal>
          </Container>
        </section>
      ) : null}

      <section data-theme="dark" className="bg-dark text-ink">
        <Container className="py-20 md:py-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Collections"
              title="Ways into listening."
            />
            <Link
              to="/collections"
              className="border-b border-line pb-1 text-sm transition-colors hover:text-accent"
            >
              All collections
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection, index) => (
              <Reveal key={collection.handle} delay={index * 0.08}>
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

      <section className="bg-canvas text-ink">
        <Container className="py-24 md:py-32">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Selected" title="Recent arrivals." />
            <Link
              to="/products"
              className="border-b border-line pb-1 text-sm transition-colors hover:text-accent"
            >
              View everything
            </Link>
          </div>
          <ProductGrid products={products} />
        </Container>
      </section>

      <section className="border-y border-line bg-canvas text-ink">
        <Container className="py-10">
          <p className="aurel-eyebrow mb-6">The houses we imagine</p>
          <BrandMarquee brands={featuredBrands} />
          <Link
            to="/brands"
            className="mt-6 inline-block border-b border-line pb-1 text-xs transition-colors hover:text-accent"
          >
            Meet the brands
          </Link>
        </Container>
      </section>

      <section className="bg-canvas text-ink">
        <Container className="py-24 md:py-32">
          <div className="mb-14 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionHeading eyebrow="Journal" title="Notes on listening." />
            </div>
            <div className="md:col-span-4 md:col-start-9 md:self-end">
              <p className="text-muted">
                Short essays on rooms, records and the decisions behind good
                equipment.
              </p>
            </div>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {stories.map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.08}>
                <EditorialCard
                  to={`/journal/${article.slug}`}
                  title={article.title}
                  excerpt={article.excerpt}
                  category={article.category}
                  readingTime={article.readingTime}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section data-theme="dark" className="bg-dark-surface text-ink">
        <Container className="py-24 md:py-32">
          <Reveal>
            <p className="aurel-eyebrow mb-8">Philosophy</p>
            <blockquote className="max-w-[24ch] font-display text-section leading-[1.1]">
              “The best equipment disappears. What remains is the music.”
            </blockquote>
            <p className="mt-10 max-w-[52ch] text-muted">
              We believe precision is a form of restraint, and that design should
              serve the act of listening rather than interrupt it.
            </p>
          </Reveal>
        </Container>
      </section>

      <section data-theme="dark" className="bg-dark text-ink">
        <Container className="py-20 md:py-28">
          <Newsletter />
        </Container>
      </section>
    </>
  );
}
