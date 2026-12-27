const PUBLIC_URL = "https://www.policyengine.org/us/south-carolina-2026-tax-changes";
const directVisit = [
  {
    type: "header",
    key: "x-forwarded-host",
    value: "south-carolina-2026-tax-changes\\.vercel\\.app",
  },
];

// Use empty string for local dev (NEXT_PUBLIC_BASE_PATH=""), otherwise default to production path
const basePath = process.env.NEXT_PUBLIC_BASE_PATH !== undefined
  ? process.env.NEXT_PUBLIC_BASE_PATH
  : "/us/south-carolina-2026-tax-changes";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(basePath ? { basePath } : {}),
  // Set the output file tracing root to this project's frontend directory
  // to avoid issues with lockfiles in parent directories
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      // Match the host root outside the basePath.
      { source: "/", basePath: false, has: directVisit, destination: PUBLIC_URL, permanent: true },
      // Match the bare basePath before the wildcard to avoid a trailing slash.
      { source: "/", has: directVisit, destination: PUBLIC_URL, permanent: true },
      {
        source: "/:path*",
        has: directVisit,
        destination: `${PUBLIC_URL}/:path*`,
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
