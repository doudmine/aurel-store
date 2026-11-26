import type { Brand } from "~/commerce/adapters/local/catalog-overlay";

type BrandMarqueeProps = {
  brands: Brand[];
};

export function BrandMarquee({ brands }: BrandMarqueeProps) {
  const names = [...brands.map((brand) => brand.name), ...brands.map((brand) => brand.name)];

  return (
    <div className="overflow-hidden border-y border-line py-6" aria-label="Featured brands">
      <ul className="aurel-marquee flex w-max items-center gap-12">
        {names.map((name, index) => (
          <li
            key={`${name}-${index}`}
            aria-hidden={index >= brands.length}
            className="font-display text-xl font-medium tracking-[-0.03em] text-muted md:text-2xl"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
