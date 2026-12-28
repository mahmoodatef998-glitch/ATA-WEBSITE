import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { redirects } from "./src/lib/redirects";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Metadata (title, description, canonical, hreflang) always in the initial <head>, for every crawler and
  // SEO tool, not streamed into <body> for user agents Next does not recognise as bots.
  htmlLimitedBots: /.*/,
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  // Admin price-list imports post the file to a server action (Vercel's request limit is 4.5 MB).
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Self-hosted fonts: rename the file when it changes (cached for a year).
      { source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // Datasheets change when the range data does: cache for a day; the model page (not the PDF) is the search landing page.
      { source: "/datasheets/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }, { key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async redirects() {
    return redirects;
  },
};

export default withNextIntl(nextConfig);
