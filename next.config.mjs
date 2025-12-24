/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin Turbopack root so Next.js doesn't pick a parent directory with another lockfile
  turbopack: {
    // ESM-safe: use the current working directory
    root: process.cwd(),
  },
};

export default nextConfig;
