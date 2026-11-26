import { Link } from "react-router";

import { Container } from "~/components/ui/Container";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { HeroSection } from "~/components/editorial/HeroSection";
import { brand } from "~/data/brand";

export function meta() {
  return [{ title: `About — ${brand.name}` }];
}

const principles = [
  {
    title: "Clarity first",
    body: "We favour components that reveal structure and detail without adding a signature of their own.",
  },
  {
    title: "Measured claims",
    body: "Specifications are published only when they are supplied and verifiable. Unknown means unknown.",
  },
  {
    title: "Quiet objects",
    body: "Industrial design should support the act of listening, not compete with it for attention.",
  },
];

export default function About() {
  return (
    <>
      <HeroSection
        eyebrow="About AUREL"
        title={
          <>
            A house for
            <br />
            listening.
          </>
        }
        description="AUREL is a fictional contemporary audio house: part engineering study, part editorial project, entirely devoted to the art of listening."
        primaryAction={{ label: "Explore the catalogue →", to: "/products" }}
      />

      <section className="bg-canvas text-ink">
        <Container className="py-24 md:py-32">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionHeading eyebrow="Why we exist" title="Less noise, more music." />
            </div>
            <div className="flex max-w-[58ch] flex-col gap-6 text-muted md:col-span-6 md:col-start-7">
              <p>
                The audio market is crowded with promises. Our approach is to
                reduce the field: a considered selection of equipment, clear
                specifications and guidance that admits what it does not know.
              </p>
              <p>
                This site is a design prototype. The catalogue comes from a
                mock Shopify Storefront, and every brand, specification and
                article is fictional sample content created to explore the
                experience.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section data-theme="dark" className="bg-dark text-ink">
        <Container className="py-24 md:py-32">
          <p className="aurel-eyebrow mb-12">Principles</p>
          <div className="grid gap-10 md:grid-cols-3">
            {principles.map((principle, index) => (
              <div key={principle.title} className="border-t border-line pt-6">
                <p className="aurel-eyebrow mb-8">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="font-display text-2xl">{principle.title}</h2>
                <p className="mt-4 text-sm text-muted">{principle.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-canvas text-ink">
        <Container className="py-20 md:py-28">
          <p className="font-display text-section max-w-[22ch] leading-[1.1]">
            Good listening begins before the first note.
          </p>
          <div className="mt-10 flex flex-wrap gap-8">
            <Link to="/guides/listening-room" className="border-b border-accent pb-1 text-sm text-accent">
              Read the guides
            </Link>
            <Link to="/journal" className="border-b border-line pb-1 text-sm transition-colors hover:text-accent">
              Visit the journal
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
