import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.136"],
  // The Jam Today legal pages read their Markdown at request time.
  outputFileTracingIncludes: {
    "/[locale]/jam-today/**": ["./content/jam-today/**/*"],
  },
};

export default withNextIntl(nextConfig);
