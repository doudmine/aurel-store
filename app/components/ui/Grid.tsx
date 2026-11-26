import type { CSSProperties, ReactNode } from "react";

import { cn } from "~/lib/cn";

type GridCols = 4 | 8 | 12;

type GridProps = {
  children: ReactNode;
  cols?: GridCols;
  className?: string;
};

export function Grid({ children, cols = 4, className }: GridProps) {
  return (
    <div
      className={cn("aurel-grid", className)}
      style={{ "--aurel-cols": cols } as CSSProperties}
    >
      {children}
    </div>
  );
}
