import { isRouteErrorResponse, Link } from "react-router";

import type { Route } from "./+types/guides.$slug";
import { getGuide, guides } from "~/data/guides";
import { Container } from "~/components/ui/Container";
import { EditorialCard } from "~/components/editorial/EditorialCard";

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    {
      title: loaderData ? `${loaderData.guide.title} — AUREL` : "Guide — AUREL",
    },
  ];
}

export function loader({ params }: Route.LoaderArgs) {
  const guide = getGuide(params.slug);
  if (!guide) throw new Response("Guide not found", { status: 404 });

  return {
    guide,
    more: guides
      .filter((item) => item.slug !== guide.slug)
      .map((item) => ({
        slug: item.slug,
        title: item.title,
        excerpt: item.excerpt,
      })),
  };
}

export default function GuideDetail({ loaderData }: Route.ComponentProps) {
  const { guide, more } = loaderData;

  return (
    <>
      <section className="bg-canvas text-ink">
        <Container className="py-14 md:py-20">
          <p className="aurel-eyebrow mb-6">Guide · {guide.readingTime}</p>
          <h1 className="text-page max-w-[20ch]">{guide.title}</h1>
          <p className="mt-8 max-w-[56ch] text-muted">{guide.excerpt}</p>
        </Container>
      </section>

      <section data-theme="dark" className="bg-dark text-ink">
        <Container className="py-20 md:py-28">
          <ol className="flex flex-col">
            {guide.steps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-6 border-t border-line py-10 md:grid-cols-12"
              >
                <span className="aurel-eyebrow md:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-2xl md:col-span-4">
                  {step.title}
                </h2>
                <p className="max-w-[56ch] text-muted md:col-span-5 md:col-start-8">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-canvas text-ink">
        <Container className="py-20 md:py-28">
          <h2 className="aurel-eyebrow mb-10">More guides</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {more.map((item) => (
              <EditorialCard
                key={item.slug}
                to={`/guides/${item.slug}`}
                title={item.title}
                excerpt={item.excerpt}
                category="Guide"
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
        {status === 404 ? "Guide not found." : "Something went wrong."}
      </h1>
      <Link to="/guides" className="mt-10 inline-block border-b border-accent pb-1 text-sm text-accent">
        All guides
      </Link>
    </Container>
  );
}
