import {
  handleShopifyRedirects,
  handleShopifyRoutes,
  type StorefrontClient,
} from "@shopify/hydrogen";

import { cartHandlers } from "~/lib/cart-handlers.server";
import { routeTemplates } from "~/lib/route-templates";
import { createRequestStorefront } from "~/lib/storefront";
import type { RuntimeEnv } from "~/lib/runtime-env";

/**
 * Runs Hydrogen's Shopify-owned routes before React Router, checks Shopify
 * redirects after a router 404, and applies Shopify response headers.
 */
export async function handleRequest(
  request: Request,
  next: (request: Request, storefrontClient: StorefrontClient) => Promise<Response>,
  env: RuntimeEnv,
): Promise<Response> {
  const storefrontClient = createRequestStorefront(request, env);
  const { requestContext } = storefrontClient;

  const shopifyResponse = handleShopifyRoutes({
    request,
    requestContext,
    storefrontClient,
    routeTemplates,
    handlers: [cartHandlers],
  });
  if (shopifyResponse) return await shopifyResponse;

  let response = await next(request, storefrontClient);

  if (response.status === 404) {
    const redirect = await handleShopifyRedirects({
      request,
      storefrontClient,
      routeTemplates,
    });
    if (redirect) return redirect;
  }

  response = new Response(response.body, response);
  requestContext.applyResponseHeaders(response.headers);
  return response;
}
