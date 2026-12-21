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
