import createNextIntlPlugin from "next-intl/plugin";
import { localizedRouteRedirects } from "./src/i18n/locale-paths";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  async redirects() {
    return localizedRouteRedirects;
  },
} satisfies import("next").NextConfig;

export default withNextIntl(nextConfig);
