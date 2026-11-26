import type { ReactNode } from "react";

import { useScrollReveal } from "~/motion/scroll";
import { cn } from "~/lib/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay }: RevealProps) {
  const ref = useScrollReveal<HTMLDivElement>({ delay });
  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
