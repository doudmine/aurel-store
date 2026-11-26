import type { ReactNode } from "react";

import { cn } from "~/lib/cn";

type BadgeVariant = "neutral" | "accent" | "outline";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-surface text-ink",
  accent: "bg-accent text-white",
  outline: "border border-line text-muted",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
