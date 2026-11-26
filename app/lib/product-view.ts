import type { ProductCardData } from "~/components/commerce/ProductCard";
import type { Product } from "~/commerce/models/product";
import { brandName } from "~/commerce/adapters/local/catalog-overlay";
import { imageSrcSet } from "~/lib/images";
import { formatMoney } from "~/lib/money";

/** Maps a normalized commerce product onto the display-only card model. */
export function toProductCardData(product: Product): ProductCardData {
  const image = product.images[0];
  const hover = product.images[1];

  return {
    handle: product.handle,
    title: product.title,
    vendor: brandName(product.brandHandle),
    price: formatMoney(product.price.min),
    available: product.available,
    badge: product.specsSource === "sample-overlay" ? "Sample specs" : undefined,
    image: {
      src: image?.url ?? "",
      alt: image?.altText ?? product.title,
      width: image?.width ?? undefined,
      height: image?.height ?? undefined,
      srcSet: image ? imageSrcSet(image.url) : undefined,
    },
    hoverImage: hover
      ? { src: hover.url, alt: hover.altText ?? "" }
      : undefined,
  };
}
