import { gql } from "@shopify/hydrogen";

export const SHOP_QUERY = gql(`
  query AurelShop {
    shop {
      name
    }
  }
`);
