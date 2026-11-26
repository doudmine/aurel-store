import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { ProductImage } from "~/commerce/models/common";
import { imageSrcSet } from "~/lib/images";
import { cn } from "~/lib/cn";

type ProductGalleryProps = {
  images: ProductImage[];
  title: string;
};

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex];

  if (!active) {
    return (
      <div className="flex aspect-[3/4] items-center justify-center bg-surface text-sm text-muted">
        No image available
      </div>
    );
  }

  const go = (direction: -1 | 1) => {
    setActiveIndex((current) =>
      (current + direction + images.length) % images.length,
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[3/4] overflow-hidden bg-surface">
        <img
          key={active.url}
          src={active.url}
          srcSet={imageSrcSet(active.url)}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={active.altText ?? title}
          width={active.width ?? undefined}
          height={active.height ?? undefined}
          className="h-full w-full object-cover"
        />
        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-canvas text-ink transition-colors hover:bg-accent hover:text-white"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-canvas text-ink transition-colors hover:bg-accent hover:text-white"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <ul className="flex gap-3 overflow-x-auto pb-1" aria-label="Product images">
          {images.map((image, index) => (
            <li key={image.url} className="shrink-0">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={cn(
                  "h-20 w-16 overflow-hidden border-2 transition-colors",
                  index === activeIndex ? "border-accent" : "border-transparent",
                )}
              >
                <img
                  src={image.url}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
