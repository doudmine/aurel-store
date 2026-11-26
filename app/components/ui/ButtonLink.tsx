import { Link } from "react-router";
import type { ComponentPropsWithoutRef } from "react";

import {
  buttonStyles,
  type ButtonSize,
  type ButtonVariant,
} from "~/components/ui/buttonStyles";

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
    </Link>
  );
}
