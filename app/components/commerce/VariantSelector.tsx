import type { ProductOption, ProductVariant } from "~/commerce/models/product";
import { cn } from "~/lib/cn";

type VariantSelectorProps = {
  options: ProductOption[];
  variants: ProductVariant[];
  selected: Record<string, string>;
  onChange: (name: string, value: string) => void;
};

export function VariantSelector({
  options,
  variants,
  selected,
  onChange,
}: VariantSelectorProps) {
  if (options.length === 0) return null;

  return (
    <div className="flex flex-col gap-7">
      {options.map((option) => (
        <fieldset key={option.name}>
          <legend className="aurel-eyebrow mb-3">{option.name}</legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const isAvailable = variants.some(
                (variant) =>
                  variant.available &&
                  variant.options[option.name] === value,
              );
              const isSelected = selected[option.name] === value;

              return (
                <button
                  key={value}
                  type="button"
                  disabled={!isAvailable}
                  aria-pressed={isSelected}
                  onClick={() => onChange(option.name, value)}
                  className={cn(
                    "min-h-11 border px-4 text-sm transition-colors",
                    isSelected
                      ? "border-accent bg-accent text-white"
                      : "border-line text-ink hover:border-accent",
                    !isAvailable && "cursor-not-allowed opacity-40",
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
