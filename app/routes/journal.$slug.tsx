import { isRouteErrorResponse, Link } from "react-router";

import type { Route } from "./+types/journal.$slug";
import { articles, getArticle } from "~/data/editorial";
import { Container } from "~/components/ui/Container";
import { EditorialCard } from "~/components/editorial/EditorialCard";

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    {
      title: loaderData ? `${loaderData.article.title} — AUREL` : "Article — AUREL",
    },
  ];
}

export function loader({ params }: Route.LoaderArgs) {
  const article = getArticle(params.slug);
  if (!article) throw new Response("Article not found", { status: 404 });

  return {
    article,
    more: articles
      .filter((item) => item.slug !== article.slug)
      .slice(0, 3)
      .map((item) => ({
        slug: item.slug,
        title: item.title,
        excerpt: item.excerpt,
        category: item.category,
        readingTime: item.readingTime,
      })),
  };
}

export default function JournalArticle({ loaderData }: Route.ComponentProps) {
  const { article, more } = loaderData;

  return (
    <>
      <article className="bg-canvas text-ink">
        <Container className="py-14 md:py-20">
          <p className="aurel-eyebrow mb-6">{article.category}</p>
          <h1 className="text-page max-w-[20ch]">{article.title}</h1>
          <div className="mt-8 flex flex-wrap gap-6 text-xs text-muted">
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            <span>{article.readingTime} read</span>
          </div>
        </Container>
      </article>

      <section data-theme="dark" className="bg-dark text-ink">
        <Container className="py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-12">
            <p className="aurel-eyebrow md:col-span-3">AUREL Journal</p>
            <div className="flex max-w-[62ch] flex-col gap-8 md:col-span-8 md:col-start-5">
              {article.body.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-ink/90">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-canvas text-ink">
        <Container className="py-20 md:py-28">
          <h2 className="aurel-eyebrow mb-10">Continue reading</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {more.map((item) => (
              <EditorialCard
                key={item.slug}
                to={`/journal/${item.slug}`}
                title={item.title}
                excerpt={item.excerpt}
                category={item.category}
                readingTime={item.readingTime}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500;
  return (
    <Container className="py-32">
      <h1 className="text-page max-w-[18ch]">
        {status === 404 ? "Article not found." : "Something went wrong."}
      </h1>
      <Link to="/journal" className="mt-10 inline-block border-b border-accent pb-1 text-sm text-accent">
        Back to the journal
      </Link>
    </Container>
  );
}
