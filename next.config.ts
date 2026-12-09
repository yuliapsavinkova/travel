import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  skipTrailingSlashRedirect: true,
  trailingSlash: false,
  experimental: {
    inlineCss: true,
    devtoolSegmentExplorer: false,
  },
  images: {
    unoptimized: process.env.NODE_ENV !== 'production', // Keep unoptimized in dev/preview to prevent hangs; optimize in production
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Temporary legacy redirects -> /:slug for Google re-indexing (safe to remove after ~1 month)
  async redirects() {
    return [
      {
        source: '/sitters-guides',
        destination: '/blog?track=sitters',
        permanent: true,
      },
      {
        source: '/homeowners-guides',
        destination: '/blog?track=homeowners',
        permanent: true,
      },
      {
        source: '/sitter-guides',
        destination: '/blog?track=sitters',
        permanent: true,
      },
      {
        source: '/sitters',
        destination: '/blog?track=sitters',
        permanent: true,
      },
      {
        source: '/homeowners',
        destination: '/blog?track=homeowners',
        permanent: true,
      },
      {
        source: '/can-you-really-travel-for-free-house-sitting-math',
        destination: '/how-much-does-house-sitting-save',
        permanent: true,
      },
      {
        source: '/blog/can-you-really-travel-for-free-house-sitting-math',
        destination: '/how-much-does-house-sitting-save',
        permanent: true,
      },
      {
        source: '/blog/:slug',
        destination: '/:slug',
        permanent: true,
      },
      {
        source: '/resources/planet-fitness-review',
        destination: '/resources',
        permanent: true,
      },
      {
        source: '/resources/:slug',
        destination: '/:slug',
        permanent: true,
      },
    ];
  },
  webpack(config, { isServer, webpack }) {
    if (!isServer) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /[\\/]polyfills[\\/]polyfill-module(\.js)?$/,
          path.join(process.cwd(), 'utils/empty-polyfill.js')
        )
      );
    }
    return config;
  },
};

export default nextConfig;
