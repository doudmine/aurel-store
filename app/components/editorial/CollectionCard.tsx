import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import { cn } from "~/lib/cn";

type CollectionCardProps = {
  handle: string;
  title: string;
  description?: string;
  index?: number;
  image?: {
    src: string;
    alt: string;
  };
  className?: string;
};

export function CollectionCard({
  handle,
  title,
  description,
  index,
  image,
  className,
}: CollectionCardProps) {
  return (
    <article className={cn("group relative", className)}>
      <Link
        to={`/collections/${handle}`}
        className="relative block aspect-[4/5] overflow-hidden bg-dark-surface"
      >
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
          />
        ) : null}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          {typeof index === "number" ? (
            <p className="aurel-eyebrow mb-3">
              {String(index + 1).padStart(2, "0")}
            </p>
          ) : null}
          <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-ink md:text-product">
            {title}
          </h3>
          {description ? (
            <p className="mt-3 max-w-[36ch] text-sm text-muted">{description}</p>
          ) : null}
        </div>
        <span className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors group-hover:bg-accent group-hover:border-accent group-hover:text-white">
          <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
