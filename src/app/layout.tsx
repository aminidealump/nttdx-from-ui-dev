import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import '@/lib/amplify-config'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'マインドフルネス瞑想',
    template: '%s | マインドフルネス瞑想',
  },
  description: 'パーソナライズされた瞑想体験で心の健康をサポート',
  keywords: ['瞑想', 'マインドフルネス', 'リラクゼーション', '健康'],
  authors: [{ name: 'NTT健康保険組合' }],
  creator: 'NTT健康保険組合',
  publisher: 'NTT健康保険組合',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || 'https://meditation-app.com'
  ),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: 'https://meditation-app.com',
    siteName: 'マインドフルネス瞑想',
    title: 'マインドフルネス瞑想',
    description: 'パーソナライズされた瞑想体験で心の健康をサポート',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'マインドフルネス瞑想',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'マインドフルネス瞑想',
    description: 'パーソナライズされた瞑想体験で心の健康をサポート',
    images: ['/twitter-image.jpg'],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'MF瞑想',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7FAFC' },
    { media: '(prefers-color-scheme: dark)', color: '#1A202C' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='ja' className='dark'>
      <head>
        <meta name='apple-mobile-web-app-capable' content='yes' />
        <meta name='apple-mobile-web-app-status-bar-style' content='default' />
        <link rel='apple-touch-icon' href='/icons/icon-192x192.png' />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background`}
      >
        {children}
      </body>
    </html>
  )
}
