import type { Route } from "./+types/journal._index";
import { articles } from "~/data/editorial";
import { Container } from "~/components/ui/Container";
import { EditorialCard } from "~/components/editorial/EditorialCard";
import { Reveal } from "~/components/motion/Reveal";

export function meta() {
  return [{ title: "Journal — AUREL" }];
}

export function loader() {
  return {
    articles: articles.map((article) => ({
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      category: article.category,
      readingTime: article.readingTime,
      publishedAt: article.publishedAt,
    })),
  };
}

export default function JournalIndex({ loaderData }: Route.ComponentProps) {
  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <header className="max-w-[22ch]">
          <p className="aurel-eyebrow mb-6">Journal</p>
          <h1 className="text-page">Notes on listening.</h1>
        </header>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {loaderData.articles.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.07}>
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
  );
}
