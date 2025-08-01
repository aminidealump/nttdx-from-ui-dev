import type { NextConfig } from 'next'
import withPWAInit from '@ducanh2912/next-pwa'

const withPWA = withPWAInit({
  dest: 'public',
  register: true,
  disable: process.env.NODE_ENV === 'development',
})

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['meditation-app.s3.amazonaws.com'],
    formats: ['image/webp', 'image/avif'],
  },
  // モバイル最適化
  experimental: {
    optimizeCss: true,
  },
}

export default withPWA(nextConfig)
