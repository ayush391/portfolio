const { env } = process;

/** Where this site's own images are stored. The same settings as src/sanity/env.ts. */
const SANITY_IMAGES = `/images/${
  env.NEXT_PUBLIC_SANITY_PROJECT_ID || env.SANITY_STUDIO_PROJECT_ID
}/${env.NEXT_PUBLIC_SANITY_DATASET || env.SANITY_STUDIO_DATASET}/`;

/**
 * Anything the pages load from a new host has to be added here.
 *
 * Scripts need 'unsafe-inline' because Next puts each page's data in inline scripts.
 * A nonce would mean rendering every page per request, and hashes would change
 * whenever the content does. Inline event handlers stay blocked.
 */
const csp = [
  "default-src 'self'",
  // React's development build uses eval for its error messages.
  `script-src 'self' 'unsafe-inline'${env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  // next/image serves everything from this site except SVGs, which it leaves on Sanity.
  `img-src 'self' data: https://cdn.sanity.io${SANITY_IMAGES}`,
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `${SANITY_IMAGES}**`,
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [{ source: "/projects", destination: "/", permanent: false }];
  },
};

module.exports = nextConfig;
