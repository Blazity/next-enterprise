import { type NextConfig } from "next"

// Importing env validates environment variables at build and start time.
import "./env.mjs"

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  cacheComponents: true,
  partialPrefetching: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        // For cross-origin CMS previews, allow trusted parents with CSP frame-ancestors on preview routes.
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    },
  ],
  rewrites: async () => [
    { source: "/healthz", destination: "/api/health" },
    { source: "/api/healthz", destination: "/api/health" },
    { source: "/health", destination: "/api/health" },
    { source: "/ping", destination: "/api/health" },
  ],
}

export default config
