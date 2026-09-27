/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  distDir: 'dist',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH ? `${process.env.NEXT_PUBLIC_BASE_PATH}/` : '',
  images: {
    // Was `true`, which fully disabled Next.js image optimization (no resize,
    // no automatic WebP/AVIF conversion). Safe to enable because `output:
    // 'export'` above is disabled — the site runs via `next start`, which
    // serves the built-in image optimization route. If this project ever
    // switches to a static export (output: 'export'), this must go back to
    // `true`, since static export has no server to run the optimizer.
    unoptimized: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "**", 
      },
    ],
  },
  // Old service URLs from before the /services/[slug] slugs were renamed
  // (see components/Footer/footerData.ts for the current slugs). Google
  // still has these old paths in its crawl history and keeps re-checking
  // them, logging them as 404s in Search Console — permanent redirects
  // point that traffic/crawl equity at the pages that replaced them.
  // Files in /public (images, video, fonts) were served with max-age=0, so
  // repeat visitors re-downloaded them every time (PageSpeed: "serve static
  // assets with an efficient cache policy"). They aren't content-hashed, so
  // this uses 30 days rather than a year — a replaced file under the same
  // name still reaches visitors within a month.
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/images/:path*", headers: cache },
      { source: "/videos/:path*", headers: cache },
      { source: "/fonts/:path*", headers: cache },
    ];
  },
  async redirects() {
    return [
      { source: "/services/gutter-cleaning", destination: "/services/gutter-services", permanent: true },
      { source: "/services/pressure-washing", destination: "/services/pressure-soft-washing", permanent: true },
      { source: "/services/soft-washing", destination: "/services/pressure-soft-washing", permanent: true },
      { source: "/services/deck-staining", destination: "/services/deck-fence-maintenance", permanent: true },
    ];
  },
};

module.exports = nextConfig;
