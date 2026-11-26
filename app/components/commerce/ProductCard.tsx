import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "~/components/ui/Badge";
import { cn } from "~/lib/cn";

export type ProductCardData = {
  handle: string;
  title: string;
  vendor: string;
  price: string;
  available: boolean;
  image: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    srcSet?: string;
  };
  hoverImage?: {
    src: string;
    alt: string;
  };
  badge?: string;
};

type ProductCardProps = {
  product: ProductCardData;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <article className={cn("group flex flex-col", className)}>
      <Link
        to={`/products/${product.handle}`}
        className="relative block aspect-[3/4] overflow-hidden bg-surface"
        aria-label={`View ${product.title}`}
      >
        <img
          src={product.image.src}
          srcSet={product.image.srcSet}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          alt={product.image.alt}
          width={product.image.width}
          height={product.image.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {product.hoverImage ? (
          <img
            src={product.hoverImage.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        ) : null}
        {product.badge ? (
          <div className="absolute left-4 top-4">
            <Badge variant="accent">{product.badge}</Badge>
          </div>
        ) : null}
        <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-canvas text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 pt-5">
        <p className="aurel-eyebrow">{product.vendor}</p>
        <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.03em] transition-colors group-hover:text-accent">
          <Link to={`/products/${product.handle}`}>{product.title}</Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="text-sm font-medium">{product.price}</span>
          {product.available ? null : (
            <span className="text-xs text-muted">Sold out</span>
          )}
        </div>
      </div>
    </article>
  );
}
