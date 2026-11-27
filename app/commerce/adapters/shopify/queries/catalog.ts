import { gql } from "@shopify/hydrogen";

const METAFIELD_IDENTIFIERS = `[
  {namespace: "custom", key: "frequency_response"},
  {namespace: "custom", key: "impedance"},
  {namespace: "custom", key: "sensitivity"},
  {namespace: "custom", key: "power_handling"},
  {namespace: "custom", key: "connectivity"},
  {namespace: "custom", key: "dimensions"},
  {namespace: "custom", key: "weight"},
  {namespace: "custom", key: "formats"},
  {namespace: "custom", key: "has_phono_input"},
  {namespace: "custom", key: "supported_impedance"},
  {namespace: "custom", key: "aurel_category"},
  {namespace: "custom", key: "aurel_brand"}
]`;

export const PRODUCT_FRAGMENT = gql(`
  fragment AurelProduct on Product {
    id
    handle
    title
    vendor
    description
    descriptionHtml
    tags
    availableForSale
    publishedAt
    featuredImage { url altText width height }
    images(first: 6) { nodes { url altText width height } }
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    variants(first: 20) {
      nodes {
        id
        title
        sku
        availableForSale
        price { amount currencyCode }
        selectedOptions { name value }
        image { url altText width height }
      }
    }
    options { name optionValues { name } }
    metafields(identifiers: [
      {namespace: "custom", key: "frequency_response"},
      {namespace: "custom", key: "impedance"},
      {namespace: "custom", key: "sensitivity"},
      {namespace: "custom", key: "power_handling"},
      {namespace: "custom", key: "connectivity"},
      {namespace: "custom", key: "dimensions"},
      {namespace: "custom", key: "weight"},
      {namespace: "custom", key: "formats"},
      {namespace: "custom", key: "has_phono_input"},
      {namespace: "custom", key: "supported_impedance"},
      {namespace: "custom", key: "aurel_category"},
      {namespace: "custom", key: "aurel_brand"}
    ]) { namespace key value type }
  }
`);

export const PRODUCTS_QUERY = gql(
  `
    query AurelProducts(
      $first: Int!
      $after: String
      $sortKey: ProductSortKeys
      $reverse: Boolean
      $query: String
    ) @inContext(country: US, language: EN) {
      products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse, query: $query) {
        pageInfo { hasNextPage endCursor }
        nodes { ...AurelProduct }
      }
    }
  `,
  [PRODUCT_FRAGMENT],
);

export const PRODUCT_BY_HANDLE_QUERY = gql(
  `
    query AurelProductByHandle($handle: String!)
    @inContext(country: US, language: EN) {
      product(handle: $handle) { ...AurelProduct }
    }
  `,
  [PRODUCT_FRAGMENT],
);

export const COLLECTIONS_QUERY = gql(`
  query AurelCollections @inContext(country: US, language: EN) {
    collections(first: 50) {
      nodes {
        id
        handle
        title
        description
        image { url altText width height }
      }
    }
  }
`);

export const COLLECTION_BY_HANDLE_QUERY = gql(
  `
    query AurelCollection($handle: String!, $first: Int!, $after: String)
    @inContext(country: US, language: EN) {
      collection(handle: $handle) {
        id
        handle
        title
        description
        image { url altText width height }
        products(first: $first, after: $after) {
          pageInfo { hasNextPage endCursor }
          nodes { ...AurelProduct }
        }
      }
    }
  `,
  [PRODUCT_FRAGMENT],
);

export const SEARCH_QUERY = gql(`
  query AurelSearch($term: String!, $first: Int!) @inContext(country: US, language: EN) {
    search(query: $term, types: [PRODUCT], first: $first) {
      nodes {
        __typename
        ... on Product {
          id
          handle
          title
          vendor
          description
        }
      }
    }
  }
`);

// Kept for the typed-query validator; the fragment identifier list is used by
// gql check to confirm every metafield key exists in the Storefront schema.
export const METAFIELD_IDENTIFIER_SOURCE = METAFIELD_IDENTIFIERS;
