import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The middleware leaves addresses with an extension alone, so "/index.html"
  // would be read as a language and get Next's own 404 page. Files that exist
  // are answered before these rewrites.
  rewrites: async () => ({
    beforeFiles: [],
    afterFiles: [{ source: "/:path((?!_next/|api/).*\\.[^/]+)", destination: "/en/:path" }],
    fallback: [],
  }),
};

export default withNextIntl(nextConfig);
