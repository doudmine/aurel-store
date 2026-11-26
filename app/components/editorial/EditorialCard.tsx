import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import { cn } from "~/lib/cn";

type EditorialCardProps = {
  to: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime?: string;
  className?: string;
};

export function EditorialCard({
  to,
  title,
  excerpt,
  category,
  readingTime,
  className,
}: EditorialCardProps) {
  return (
    <article className={cn("group flex flex-col border-t border-line pt-6", className)}>
      <div className="flex items-center justify-between gap-4">
        <p className="aurel-eyebrow">{category}</p>
        {readingTime ? <p className="text-xs text-muted">{readingTime}</p> : null}
      </div>
      <h3 className="mt-5 max-w-[22ch] font-display text-2xl font-medium leading-tight tracking-[-0.03em] transition-colors group-hover:text-accent">
        <Link to={to}>{title}</Link>
      </h3>
      <p className="mt-4 max-w-[52ch] text-sm text-muted">{excerpt}</p>
      <Link
        to={to}
        className="mt-6 inline-flex w-fit items-center gap-2 border-b border-line pb-1 text-xs font-medium transition-colors group-hover:border-accent group-hover:text-accent"
      >
        Read article
        <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </article>
  );
}
