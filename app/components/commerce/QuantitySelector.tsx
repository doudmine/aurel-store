import { Minus, Plus } from "lucide-react";

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex h-12 items-center border border-line">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="grid h-full w-11 place-items-center transition-colors hover:bg-surface disabled:opacity-40"
      >
        <Minus size={15} aria-hidden="true" />
      </button>
      <output aria-live="polite" className="w-10 text-center text-sm tabular-nums">
        {value}
      </output>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="grid h-full w-11 place-items-center transition-colors hover:bg-surface disabled:opacity-40"
      >
        <Plus size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
