import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

import { cn } from "~/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
  suffix?: ReactNode;
};

const fieldClasses = [
  "h-12 w-full border border-line bg-transparent px-4 text-sm text-ink",
  "placeholder:text-muted transition-colors",
  "focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  "aria-[invalid=true]:border-accent",
].join(" ");

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, suffix, id, className, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="aurel-eyebrow">
        {label}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          className={cn(fieldClasses, suffix ? "pr-12" : undefined, className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error ? errorId : hint ? hintId : undefined
          }
          {...props}
        />
        {suffix ? (
          <div className="absolute inset-y-0 right-4 flex items-center text-muted">
            {suffix}
          </div>
        ) : null}
      </div>
      {error ? (
        <p id={errorId} className="text-xs text-accent">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
