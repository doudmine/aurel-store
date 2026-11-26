import { forwardRef, useId } from "react";
import type { SelectHTMLAttributes } from "react";

import { cn } from "~/lib/cn";

type SelectOption = { value: string; label: string };

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: SelectOption[];
  hint?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ label, options, hint, id, className, ...props }, ref) {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const hintId = `${selectId}-hint`;

    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={selectId} className="aurel-eyebrow">
          {label}
        </label>
        <select
          ref={ref}
          id={selectId}
          className={cn(
            "h-12 w-full border border-line bg-transparent px-4 text-sm text-ink",
            "focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            className,
          )}
          aria-describedby={hint ? hintId : undefined}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {hint ? (
          <p id={hintId} className="text-xs text-muted">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);
