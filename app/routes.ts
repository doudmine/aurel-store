import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("design-system", "routes/design-system.tsx"),

  layout("layouts/storefront.tsx", [
    route("products", "routes/products._index.tsx"),
    route("products/:handle", "routes/products.$handle.tsx"),
    route("collections", "routes/collections._index.tsx"),
    route("collections/:handle", "routes/collections.$handle.tsx"),
    route("brands", "routes/brands._index.tsx"),
    route("brands/:handle", "routes/brands.$handle.tsx"),
    route("search", "routes/search.tsx"),
    route("cart", "routes/cart.tsx"),
    route("wishlist", "routes/wishlist.tsx"),
    route("compare", "routes/compare.tsx"),
    route("build", "routes/build.tsx"),
    route("checkout", "routes/checkout.tsx"),
    route("checkout/confirmation", "routes/checkout.confirmation.tsx"),
  ]),

  layout("layouts/editorial.tsx", [
    ...prefix("journal", [
      index("routes/journal._index.tsx"),
      route(":slug", "routes/journal.$slug.tsx"),
    ]),
    ...prefix("guides", [
      index("routes/guides._index.tsx"),
      route(":slug", "routes/guides.$slug.tsx"),
    ]),
    route("about", "routes/about.tsx"),
    route("contact", "routes/contact.tsx"),
  ]),

  route("*", "routes/$.tsx"),
] satisfies RouteConfig;
