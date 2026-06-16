/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'api.telegram.org' },
    ],
  },
  async rewrites() {
    return [
      { source: '/api/:path*', destination: 'http://starshop-backend:3001/api/:path*' },
    ];
  },
};
module.exports = nextConfig;
