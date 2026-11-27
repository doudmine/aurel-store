import { createContext } from "react-router";

/**
 * Runtime configuration is injected by the server entry (Node or Workers) and
 * read from React Router context. No module-level `process.env` is needed.
 */
export type RuntimeEnv = {
  PUBLIC_STORE_DOMAIN: string;
  PUBLIC_STOREFRONT_API_TOKEN: string;
  PUBLIC_STOREFRONT_ID: string;
  SHOP_ID: string;
  STOREFRONT_API_VERSION: string;
  mode: string;
};

export const runtimeEnvContext = createContext<RuntimeEnv>();

export function createRuntimeEnv(
  source: Record<string, string | undefined>,
): RuntimeEnv {
  return {
    PUBLIC_STORE_DOMAIN: source.PUBLIC_STORE_DOMAIN ?? "",
    PUBLIC_STOREFRONT_API_TOKEN: source.PUBLIC_STOREFRONT_API_TOKEN ?? "",
    PUBLIC_STOREFRONT_ID: source.PUBLIC_STOREFRONT_ID ?? "",
    SHOP_ID: source.SHOP_ID ?? "",
    STOREFRONT_API_VERSION: source.STOREFRONT_API_VERSION ?? "2026-10",
    mode: source.NODE_ENV ?? source.MODE ?? "development",
  };
}

/** Node fallback only; Workers supply env through context instead. */
export function runtimeEnvFromProcess(): RuntimeEnv {
  return createRuntimeEnv(
    typeof process === "undefined" ? {} : (process.env as Record<string, string | undefined>),
  );
}
