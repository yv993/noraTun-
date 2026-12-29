import { deviceSizes, imageSizes } from "./scripts/picture-widths.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Photography is self-hosted from the start (assets/photos, static imports):
  // real dimensions, automatic blur placeholders, no third-party image host.
  images: {
    // Every size is made before the build by scripts/pictures.mjs and served as
    // a plain file. Vercel's own conversion stops at 5,000 a month on the free
    // plan and then answers 402, which left pictures missing on 2026-12-26.
    loader: "custom",
    loaderFile: "./lib/pictureLoader.ts",
    deviceSizes,
    imageSizes,
    // q=75 measured 28% heavier than q=65 with no visible difference on this
    // photography. The quality is applied in scripts/pictures.mjs: photographs
    // 65, drawings 75.
    qualities: [65, 75],
  },
  async rewrites() {
    return {
      // same address, lighter file, for every browser that can read AVIF
      beforeFiles: [
        {
          source: "/pics/:name.webp",
          has: [{ type: "header", key: "accept", value: ".*image/avif.*" }],
          destination: "/pics/:name.avif",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        // MEASURED on the live deployment: the only security header present
        // was Vercel's own HSTS. These four are the ones a brochure site can
        // set without knowing anything about its own scripts.
        //
        // No Content-Security-Policy here on purpose. Next injects inline
        // bootstrap scripts, so a real policy needs a per-request nonce and
        // middleware; a `unsafe-inline` policy is theatre and a strict one
        // added blind would white-screen the site. It is worth doing properly,
        // as its own change, with the deployed pages checked afterwards.
        source: "/:path*",
        headers: [
          // the pages embed no third-party frames and should not be framed:
          // clickjacking cover for the booking dialog
          { key: "X-Frame-Options", value: "DENY" },
          // no MIME sniffing — the photographs and sheets are served as-is
          { key: "X-Content-Type-Options", value: "nosniff" },
          // send the origin to other sites, the full path only to ourselves
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // nothing here asks for a camera, a microphone or a location, so
          // nothing embedded in it may either
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
      {
        // the flora cut-outs are content-hashed by name and never change
        source: "/flora/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // ready-made picture sizes; the address carries the picture's own hash
        source: "/pics/:path*",
        headers: [
          // one address, two formats: caches must keep them apart
          { key: "Vary", value: "Accept" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // the study sheets a home's page links to. One file per sheet, written
        // once by scripts/sheets.mjs and never edited in place — a new drawing
        // would be a new sheet with a new name.
        source: "/sheets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  // the round "N" badge in the bottom-left corner is Next's own dev-tools
  // indicator, not site chrome; it never ships in a build. Kept out of the
  // dev view too so screenshots match production.
  devIndicators: false,
};
export default nextConfig;
