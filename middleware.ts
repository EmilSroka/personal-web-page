import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Run on locale-prefixed paths and the bare page paths (so they redirect to
  // the visitor's locale). Do NOT run on / (the root rickroll page) or static assets.
  matcher: [
    "/(pl|uk|ar|he|en)/:path*",
    "/housewarming",
    "/capybara-labs",
    "/jam-today/:path*",
  ],
};
