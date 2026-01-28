import type { Metadata } from 'next'
import { Providers } from '@/components/Providers'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Treasure Hunt | On-Chain Treasure Hunting Game',
  description:
    'Hunt for treasure on a global scale. Connect your wallet, pick a location, and if the treasure is within your search radius, you win the entire prize pool.',
  keywords: ['web3', 'game', 'blockchain', 'treasure hunt', 'crypto', 'NFT'],
  openGraph: {
    title: 'Treasure Hunt',
    description: 'On-Chain Global Treasure Hunting Game',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Treasure Hunt',
    description: 'On-Chain Global Treasure Hunting Game',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ocean">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
