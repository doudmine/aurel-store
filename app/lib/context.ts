import { createContext } from "react-router";
import type { StorefrontClient } from "@shopify/hydrogen";

/** Request-scoped Hydrogen Storefront API client, set by root middleware. */
export const storefrontContext = createContext<StorefrontClient>();

export type ShopIdentity = {
  shopId: string;
  storefrontId: string;
  myshopifyDomain: string;
};

/** Serialized shop identity for ShopifyScripts, set by root middleware. */
export const shopIdentityContext = createContext<ShopIdentity>();
