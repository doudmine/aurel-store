import type { ReactNode } from "react";

import { useMaskReveal } from "~/motion/scroll";
import { cn } from "~/lib/cn";

type MaskRevealProps = {
  children: ReactNode;
  className?: string;
};

export function MaskReveal({ children, className }: MaskRevealProps) {
  const ref = useMaskReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}
