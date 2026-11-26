import type { ReactNode } from "react";

import { cn } from "~/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "start" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? <p className="aurel-eyebrow">{eyebrow}</p> : null}
      <h2 className="text-section max-w-[18ch]">{title}</h2>
      {description ? (
        <p className="max-w-[58ch] text-muted">{description}</p>
      ) : null}
    </div>
  );
}
