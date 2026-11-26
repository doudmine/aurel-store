const DEFAULT_WIDTHS = [400, 800, 1200];

export function responsiveImageUrl(url: string, width: number): string {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}width=${width}`;
}

export function imageSrcSet(
  url: string,
  widths: number[] = DEFAULT_WIDTHS,
): string {
  return widths
    .map((width) => `${responsiveImageUrl(url, width)} ${width}w`)
    .join(", ");
}
