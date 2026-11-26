const PRODUCT_FIELDS = `
fragment ProductFields on Product {
  id
  title
  handle
  description
  descriptionHtml
  vendor
  productType
  tags
  availableForSale
  publishedAt
  priceRange {
    minVariantPrice { amount currencyCode }
    maxVariantPrice { amount currencyCode }
  }
  images(first: 6) {
    nodes { url altText width height }
  }
  variants(first: 20) {
    nodes {
      id
      title
      sku
      availableForSale
      price { amount currencyCode }
      selectedOptions { name value }
    }
  }
  options { name values }
}
`;

export const PRODUCTS_QUERY = `
query Products(
  $first: Int!
  $after: String
  $sortKey: ProductSortKeys
  $reverse: Boolean
  $query: String
) {
  products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse, query: $query) {
    pageInfo { hasNextPage endCursor }
    nodes { ...ProductFields }
  }
}
${PRODUCT_FIELDS}
`;

export const PRODUCT_BY_HANDLE_QUERY = `
query ProductByHandle($handle: String!) {
  product(handle: $handle) { ...ProductFields }
}
${PRODUCT_FIELDS}
`;

export const COLLECTIONS_QUERY = `
query Collections($first: Int!) {
  collections(first: $first) {
    nodes {
      id
      handle
      title
      description
      image { url altText width height }
    }
  }
}
`;

export const COLLECTION_BY_HANDLE_QUERY = `
query CollectionByHandle($handle: String!, $first: Int!) {
  collection(handle: $handle) {
    id
    handle
    title
    description
    image { url altText width height }
    products(first: $first) {
      pageInfo { hasNextPage endCursor }
      nodes { ...ProductFields }
    }
  }
}
${PRODUCT_FIELDS}
`;

export const PREDICTIVE_SEARCH_QUERY = `
query PredictiveSearch($query: String!) {
  predictiveSearch(query: $query) {
    products {
      id
      title
      handle
      vendor
      description
    }
  }
}
`;
