import { formatMoney } from "~/lib/money";
import type { Money } from "~/commerce/models/common";
import { cn } from "~/lib/cn";

export { formatMoney };

type PriceProps = Money & {
  className?: string;
};

export function Price({ amount, currencyCode, className }: PriceProps) {
  return (
    <span className={cn("tabular-nums", className)}>
      {formatMoney({ amount, currencyCode })}
    </span>
  );
}
