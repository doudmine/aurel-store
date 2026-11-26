import { useLocation } from "react-router";
import type { ReactNode } from "react";

type PageTransitionProps = {
  children: ReactNode;
};

/**
 * Lightweight route entry animation. CSS-only so content is never hidden by a
 * JavaScript animation state, including in reduced-motion mode.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="aurel-page-enter">
      {children}
    </div>
  );
}
