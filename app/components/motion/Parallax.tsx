import { useParallax } from "~/motion/scroll";
import { cn } from "~/lib/cn";

type ParallaxProps = {
  src: string;
  alt: string;
  className?: string;
};

export function Parallax({ src, alt, className }: ParallaxProps) {
  const ref = useParallax<HTMLImageElement>();

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
