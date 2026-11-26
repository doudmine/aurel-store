import { X } from "lucide-react";

import { brandName } from "~/commerce/adapters/local/catalog-overlay";
import { formatMoney } from "~/lib/money";
import type { AudioSpecs, Product } from "~/commerce/models/product";

type ComparisonTableProps = {
  products: Product[];
  onRemove: (handle: string) => void;
};

const SPEC_LABELS: Record<keyof AudioSpecs, string> = {
  frequencyResponse: "Frequency response",
  impedance: "Impedance",
  sensitivity: "Sensitivity",
  powerHandling: "Power handling",
  connectivity: "Connectivity",
  dimensions: "Dimensions",
  weight: "Weight",
  formats: "Supported formats",
  hasPhonoInput: "Phono input",
  supportedImpedance: "Supported impedance",
};

function display(value: unknown): string {
  if (value === undefined || value === null) return "Not supplied";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.join(", ");
  return String(value);
}

export function ComparisonTable({ products, onRemove }: ComparisonTableProps) {
  const specKeys = Array.from(
    new Set(
      products.flatMap((product) =>
        product.specs ? (Object.keys(product.specs) as Array<keyof AudioSpecs>) : [],
      ),
    ),
  );

  return (
    <div className="overflow-x-auto border border-line">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <caption className="sr-only">Product comparison</caption>
        <thead>
          <tr>
            <th scope="col" className="w-48 border-b border-line p-4 align-top">
              <span className="aurel-eyebrow">Specification</span>
            </th>
            {products.map((product) => (
              <th
                key={product.handle}
                scope="col"
                className="border-b border-l border-line p-4 align-top"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-medium">
                      {product.title}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {brandName(product.brandHandle)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(product.handle)}
                    aria-label={`Remove ${product.title} from comparison`}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          <tr>
            <th scope="row" className="p-4 text-muted">
              Price
            </th>
            {products.map((product) => (
              <td key={product.handle} className="border-l border-line p-4">
                {formatMoney(product.price.min)}
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row" className="p-4 text-muted">
              Category
            </th>
            {products.map((product) => (
              <td key={product.handle} className="border-l border-line p-4">
                {product.category.replace("-", " ")}
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row" className="p-4 text-muted">
              Availability
            </th>
            {products.map((product) => (
              <td key={product.handle} className="border-l border-line p-4">
                {product.available ? "Available" : "Sold out"}
              </td>
            ))}
          </tr>
          {specKeys.map((key) => (
            <tr key={key}>
              <th scope="row" className="p-4 text-muted">
                {SPEC_LABELS[key]}
              </th>
              {products.map((product) => (
                <td
                  key={product.handle}
                  className="border-l border-line p-4 text-muted"
                >
                  {display(product.specs?.[key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
