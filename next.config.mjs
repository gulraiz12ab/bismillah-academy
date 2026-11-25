/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // The E-Sheet generator reads its font and Urdu artwork from disk at request time.
  outputFileTracingIncludes: {
    "/api/e-sheet": ["./lib/esheet/assets/**/*"],
  },
};

export default nextConfig;
