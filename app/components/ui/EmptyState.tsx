import type { ReactNode } from "react";

import { SectionHeading } from "~/components/ui/SectionHeading";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-start justify-center border-y border-line py-16">
      <SectionHeading
        eyebrow="Nothing here yet"
        title={title}
        description={description}
      />
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
