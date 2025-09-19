import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CryptoQuest Daily',
  description: 'Your daily dose of crypto discovery and token rewards',
  manifest: '/manifest.json',
  other: {
    'fc:frame': 'vNext',
    'fc:frame:name': 'CryptoQuest Daily',
    'fc:frame:icon': '/icon-192x192.png',
    'fc:frame:home_url': process.env.NEXT_PUBLIC_URL || 'http://localhost:3000',
    'fc:frame:splash_image_url': '/splash.png',
    'fc:frame:splash_background_color': '#1e1b4b',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
