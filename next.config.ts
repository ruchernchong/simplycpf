import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
    browserToTerminal: "error",
    serverFunctions: true,
  },
  typedRoutes: true,
  experimental: {
    strictRouteTypes: true,
    typedEnv: true,
    turbopackRustReactCompiler: true,
    requestInsights: true,
  },
  async rewrites() {
    return {
      afterFiles: [
        {
          source: "/ph/static/:path*",
          destination: "https://eu-assets.i.posthog.com/static/:path*",
        },
        {
          source: "/ph/:path*",
          destination: "https://eu.i.posthog.com/:path*",
        },
      ],
      fallback: [
        {
          source: "/:path*",
          has: [{ type: "header", key: "x-simplycpf-markdown", value: "1" }],
          destination: "/agent-not-found.md",
        },
      ],
    };
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
