import { createRequestHandler, RouterContextProvider } from "react-router";

import * as build from "../build/server/index.js";
import { createRuntimeEnv, runtimeEnvContext } from "../app/lib/runtime-env";

const handler = createRequestHandler(build, "production");

export default {
  async fetch(request, env) {
    const context = new RouterContextProvider();
    context.set(
      runtimeEnvContext,
      createRuntimeEnv(env as Record<string, string | undefined>),
    );
    return handler(request, context);
  },
};
