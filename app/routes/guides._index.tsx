import type { Route } from "./+types/guides._index";
import { guides } from "~/data/guides";
import { Container } from "~/components/ui/Container";
import { EditorialCard } from "~/components/editorial/EditorialCard";

export function meta() {
  return [{ title: "Buying guides — AUREL" }];
}

export function loader() {
  return {
    guides: guides.map((guide) => ({
      slug: guide.slug,
      title: guide.title,
      excerpt: guide.excerpt,
      readingTime: guide.readingTime,
    })),
  };
}

export default function GuidesIndex({ loaderData }: Route.ComponentProps) {
  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <header className="max-w-[24ch]">
          <p className="aurel-eyebrow mb-6">Guides</p>
          <h1 className="text-page">Buying with intent.</h1>
        </header>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {loaderData.guides.map((guide) => (
            <EditorialCard
              key={guide.slug}
              to={`/guides/${guide.slug}`}
              title={guide.title}
              excerpt={guide.excerpt}
              category="Guide"
              readingTime={guide.readingTime}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
