import type { NextConfig } from "next";

/**
 * NoChakkar.com — Next.js configuration
 *
 * Self-hosted on an aaPanel VPS (Nginx → Node on 127.0.0.1) behind Cloudflare.
 *
 * 1. Strict HTTP security headers on every route.
 * 2. www.nochakkar.com → nochakkar.com (301).
 * 3. PWA wiring: the service worker (public/sw.js) and manifest are served with
 *    the right caching / scope headers.
 */

const isDev = process.env.NODE_ENV !== "production";

/** Canonical site (apex). www is redirected to it below. */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://nochakkar.com").replace(/\/$/, "");
const SITE_HOST = new URL(SITE_URL).host; // nochakkar.com
const WWW_HOST = SITE_HOST.startsWith("www.") ? SITE_HOST : `www.${SITE_HOST}`;

/**
 * Content-Security-Policy.
 *
 * Everything is served from our own origin: no third-party scripts, fonts,
 * analytics or auth providers. Guide pages are statically generated (SSG +
 * ISR), so per-request nonces aren't possible; Next.js's small inline
 * bootstrap scripts and our escaped JSON-LD need 'unsafe-inline' for
 * scripts. User-submitted text is always rendered as plain text by React.
 */
const csp = [
  `default-src 'self'`,
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data: blob:`,
  `font-src 'self' data:`,
  `connect-src 'self' https://${SITE_HOST} https://${WWW_HOST}${isDev ? " ws: wss:" : ""}`,
  `manifest-src 'self'`,
  `worker-src 'self'`,
  `media-src 'self'`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  ...(isDev ? [] : [`upgrade-insecure-requests`]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
    // No remote image hosts: all imagery is local, which keeps CSP strict.
    remotePatterns: [],
  },

  experimental: {
    // Tree-shake heavy packages if they are ever imported client-side.
    optimizePackageImports: ["zod"],
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: WWW_HOST }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // ── PWA: service worker must never be cached by the HTTP layer so that
      // new versions roll out immediately; scope is the whole site.
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/manifest.json",
        headers: [
          { key: "Content-Type", value: "application/manifest+json; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
      {
        source: "/icons/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      // Admin and API responses must never be stored by shared caches.
      {
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
