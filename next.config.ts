
import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/ttja25gl/image/upload/**',
        search: '',
      },
    ],
  },

  outputFileTracingExcludes: {
    '/*': ['./design/**/*', './reference/**/*'],
  },

  async redirects() {
    return [
      {
        source: '/join-us',
        destination: '/join',
        permanent: true,
      },
    ];
  },
};

export default config;

