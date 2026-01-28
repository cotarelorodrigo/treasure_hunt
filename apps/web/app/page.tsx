'use client'

import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { PrizePool } from '@/components'
import { Button } from '@/components/ui'

export default function HomePage() {
  const { isConnected } = useAccount()

  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-dark via-ocean to-ocean-light opacity-50" />
        <div className="absolute inset-0 bg-[url('/textures/ocean.png')] opacity-10" />

        {/* Content */}
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          {/* Logo/Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="text-6xl mb-4 block">🏴‍☠️</span>
            <h1 className="font-pixel text-3xl md:text-5xl text-gold text-pixel-gold leading-relaxed">
              TREASURE
              <br />
              HUNT
            </h1>
            <p className="font-silk text-parchment-light text-lg mt-4">
              One treasure. One planet. One winner.
            </p>
          </motion.div>

          {/* Prize Pool */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
            <PrizePool />
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-4"
          >
            {isConnected ? (
              <Link href="/play">
                <Button variant="gold" size="lg" className="min-w-[200px]">
                  Start Hunting
                </Button>
              </Link>
            ) : (
              <ConnectButton.Custom>
                {({ openConnectModal }) => (
                  <Button variant="gold" size="lg" className="min-w-[200px]" onClick={openConnectModal}>
                    Connect Wallet
                  </Button>
                )}
              </ConnectButton.Custom>
            )}

            <p className="text-parchment/60 text-sm">
              Connect your wallet to start searching
            </p>
          </motion.div>
        </div>
      </section>

      {/* How it works - Brief */}
      <section className="bg-ocean-dark border-t-4 border-pirate-black py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-pixel text-gold text-center text-lg mb-12">HOW IT WORKS</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🗺️',
                title: 'Pick a Spot',
                description: 'Choose any location on the world map where you think the treasure is hidden.',
              },
              {
                icon: '📏',
                title: 'Set Radius',
                description: 'Select your search radius. Bigger radius = higher cost but better odds.',
              },
              {
                icon: '💰',
                title: 'Win or Grow',
                description: "If treasure is in your radius, you win it all. If not, the prize pool grows.",
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <span className="text-4xl block mb-4">{step.icon}</span>
                <h3 className="font-pixel text-gold text-sm mb-2">{step.title}</h3>
                <p className="text-parchment-light text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pirate-black py-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-pixel text-parchment/50 text-xs">
            🏴‍☠️ TREASURE HUNT © 2024
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-parchment/50 hover:text-gold text-sm transition-colors">
              Twitter
            </a>
            <a href="#" className="text-parchment/50 hover:text-gold text-sm transition-colors">
              Discord
            </a>
            <a href="#" className="text-parchment/50 hover:text-gold text-sm transition-colors">
              Docs
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
