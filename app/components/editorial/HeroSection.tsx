import type { ReactNode } from "react";
import { Link } from "react-router";

import { Container } from "~/components/ui/Container";
import { cn } from "~/lib/cn";

type HeroAction = {
  label: string;
  to: string;
};

type HeroSectionProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  theme?: "dark" | "light";
  className?: string;
};

export function HeroSection({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  theme = "dark",
  className,
}: HeroSectionProps) {
  return (
    <section
      data-theme={theme}
      className={cn("overflow-hidden bg-canvas text-ink", className)}
    >
      <Container className="py-28 md:py-40 lg:py-48">
        <p className="aurel-eyebrow mb-8">{eyebrow}</p>
        <h1 className="max-w-[13ch] text-display">{title}</h1>
        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <p className="max-w-[46ch] text-muted md:col-span-5 md:col-start-7">
            {description}
          </p>
          {primaryAction || secondaryAction ? (
            <div className="flex flex-wrap gap-6 md:col-span-12">
              {primaryAction ? (
                <Link
                  to={primaryAction.to}
                  className="inline-flex items-center gap-3 border-b border-accent pb-2 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
                >
                  {primaryAction.label}
                </Link>
              ) : null}
              {secondaryAction ? (
                <Link
                  to={secondaryAction.to}
                  className="inline-flex items-center gap-3 border-b border-line pb-2 text-sm font-medium transition-colors hover:text-accent"
                >
                  {secondaryAction.label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
