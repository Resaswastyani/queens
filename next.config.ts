import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Metadata selalu dirender di <head> sejak awal (bukan streaming), agar verifikasi
  // Google Search Console dan semua crawler pratinjau link langsung membacanya.
  htmlLimitedBots: /.*/,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
};

export default nextConfig;
