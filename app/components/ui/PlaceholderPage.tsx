import { Link } from "react-router";

import { brand } from "~/data/brand";
import { Container } from "~/components/ui/Container";
import { SectionHeading } from "~/components/ui/SectionHeading";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

/** Temporary shell used by foundation routes until their real pages land in Phase 4. */
export function PlaceholderPage({
  eyebrow,
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <>
      <section data-theme="dark" className="bg-canvas text-ink">
        <Container className="py-24 md:py-32">
          <p className="aurel-eyebrow mb-6">{eyebrow}</p>
          <h1 className="text-page max-w-[16ch]">{title}</h1>
        </Container>
      </section>

      <section className="bg-canvas text-ink">
        <Container className="py-20 md:py-28">
          <SectionHeading
            eyebrow={`${brand.name} — In progress`}
            title="This space is being composed."
            description={description}
          />
          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/"
              className="border-b border-accent pb-1 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
            >
              Return to the homepage
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
