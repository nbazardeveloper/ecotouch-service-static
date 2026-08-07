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
};

module.exports = nextConfig;
