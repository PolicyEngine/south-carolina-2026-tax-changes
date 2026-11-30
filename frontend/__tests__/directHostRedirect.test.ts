import { createRequire } from "node:module";
import { expect, it } from "vitest";

const config = createRequire(__filename)("../next.config.js");

it("permanently redirects only direct visits to the production Vercel host", async () => {
  const publicUrl = "https://www.policyengine.org/us/south-carolina-2026-tax-changes";
  const has = [
    {
      type: "header",
      key: "x-forwarded-host",
      value: "south-carolina-2026-tax-changes\\.vercel\\.app",
    },
  ];

  expect(await config.redirects?.()).toEqual([
    { source: "/", basePath: false, has, destination: publicUrl, permanent: true },
    { source: "/", has, destination: publicUrl, permanent: true },
    {
      source: "/:path*",
      has,
      destination: `${publicUrl}/:path*`,
      permanent: true,
    },
  ]);
});
