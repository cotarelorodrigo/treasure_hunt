'use client'

import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useTreasureHunt } from '@/hooks'
import { formatEth } from '@/lib/utils'

function PixelButton({
  children,
  onClick,
  className = '',
  size = 'md',
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  size?: 'md' | 'lg'
}) {
  const dims =
    size === 'lg'
      ? { outer: 'h-[64px] w-[320px]', face: 'h-[60px] w-[316px] text-sm', shadow: 'h-[60px] w-[316px]' }
      : { outer: 'h-[52px] w-[204px]', face: 'h-[48px] w-[200px] text-[11px]', shadow: 'h-[48px] w-[200px]' }

  return (
    <button
      onClick={onClick}
      className={`relative block ${dims.outer} ${className}`}
    >
      <div className={`absolute top-1 left-1 ${dims.shadow} bg-gold-dark`} />
      <div
        className={`absolute top-0 left-0 ${dims.face} bg-gold border-[3px] border-pirate-black flex items-center justify-center gap-2 font-pixel text-pirate-black transition-all duration-100 active:translate-x-1 active:translate-y-1`}
      >
        {children}
      </div>
    </button>
  )
}

function NavBar() {
  return (
    <nav className="flex items-center justify-between w-full h-16 px-12 bg-shadow-dark/80">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 border-2 border-gold-dark overflow-hidden pixelated">
          <Image
            src="/images/Icon-Chest.png"
            alt="Treasure Hunt"
            width={32}
            height={32}
            className="pixelated w-full h-full object-cover"
          />
        </div>
        <span className="font-pixel text-gold text-xs">TREASURE HUNT</span>
      </div>

      <div className="flex items-center gap-6">
        <Link
          href="/play"
          className="font-pixel text-parchment-light text-[9px] hover:text-gold transition-colors"
        >
          GAME
        </Link>
        <Link
          href="/leaderboard"
          className="font-pixel text-parchment text-[9px] hover:text-gold transition-colors"
        >
          LEADERBOARD
        </Link>
        <Link
          href="/how-to-play"
          className="font-pixel text-parchment text-[9px] hover:text-gold transition-colors"
        >
          HOW TO PLAY
        </Link>

        <ConnectButton.Custom>
          {({ account, chain, openAccountModal, openConnectModal, mounted }) => {
            const ready = mounted
            const connected = ready && account && chain

            if (!connected) {
              return (
                <PixelButton onClick={openConnectModal} size="md">
                  CONNECT WALLET
                </PixelButton>
              )
            }

            return (
              <PixelButton onClick={openAccountModal} size="md">
                {account.displayName}
              </PixelButton>
            )
          }}
        </ConnectButton.Custom>
      </div>
    </nav>
  )
}

function HeroSection() {
  const { prizePool } = useTreasureHunt()

  return (
    <section className="flex flex-col items-center gap-8 px-12 py-[60px] w-full">
      {/* Hero Banner */}
      <div className="w-full h-[320px] border-[3px] border-gold-dark overflow-hidden relative bg-gradient-to-b from-[#F4A828] via-[#2E8B57] to-[#1A3C5A]">
        <div className="absolute inset-0 bg-[url('/images/Icon-Ship.png')] bg-center bg-no-repeat bg-[length:120px] opacity-30 pixelated" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-ocean to-transparent" />
      </div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-pixel text-gold text-5xl drop-shadow-[0_4px_20px_rgba(244,208,63,0.33)]"
      >
        TREASURE HUNT
      </motion.h1>

      {/* Subtitle */}
      <p className="font-pixel text-parchment-light text-sm tracking-[3px]">
        ON-CHAIN PIRATE ADVENTURE
      </p>

      {/* Prize Pool */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col items-center gap-2"
      >
        <p className="font-pixel text-parchment text-[10px] tracking-[2px]">
          CURRENT PRIZE POOL
        </p>
        <p className="font-pixel text-gold text-[56px] drop-shadow-[0_0_30px_rgba(244,208,63,0.27)]">
          {prizePool !== undefined ? `${formatEth(prizePool, 4)} ETH` : '...'}
        </p>
        <p className="font-silk text-parchment-light text-base">
          &nbsp;
        </p>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <ConnectButton.Custom>
          {({ account, chain, openConnectModal, mounted }) => {
            const ready = mounted
            const connected = ready && account && chain

            if (connected) {
              return (
                <Link href="/play">
                  <PixelButton size="lg">START HUNTING</PixelButton>
                </Link>
              )
            }

            return (
              <PixelButton onClick={openConnectModal} size="lg">
                CONNECT WALLET
              </PixelButton>
            )
          }}
        </ConnectButton.Custom>
      </motion.div>
    </section>
  )
}

function GlobalStats() {
  const { currentRound, totalAttempts } = useTreasureHunt()

  const stats = [
    { value: currentRound ? currentRound.toString() : '—', label: 'ROUNDS PLAYED' },
    { value: totalAttempts ? totalAttempts.toString() : '—', label: 'TOTAL SEARCHES' },
  ]

  return (
    <section className="flex justify-around items-center w-full px-12 py-8 bg-shadow-dark">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col items-center gap-2">
          <span className="font-pixel text-gold text-2xl drop-shadow-[0_0_12px_rgba(244,208,63,0.27)]">
            {stat.value}
          </span>
          <span className="font-pixel text-parchment text-[8px]">
            {stat.label}
          </span>
        </div>
      ))}
    </section>
  )
}

function Features() {
  const features = [
    {
      icon: '/images/Icon-Compass.png',
      title: 'EXPLORE',
      description:
        'Search the map grid for\nhidden treasure locations\nacross the blockchain seas',
    },
    {
      icon: '/images/Icon-Spyglass.png',
      title: 'DISCOVER',
      description:
        'Use your spyglass to zoom\nin on coordinates and find\nthe buried treasure',
    },
    {
      icon: '/images/Icon-Coin.png',
      title: 'COLLECT',
      description:
        'Claim the entire prize pool\nwhen you find the treasure.\nWinner takes all!',
    },
  ]

  return (
    <section className="flex justify-center gap-8 w-full px-12 py-12">
      {features.map((feature, i) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4 w-[320px] p-6 bg-shadow-dark border-2 border-gold-dark"
        >
          <div className="w-12 h-12 border-2 border-gold-dark overflow-hidden pixelated">
            <Image
              src={feature.icon}
              alt={feature.title}
              width={48}
              height={48}
              className="pixelated w-full h-full object-cover"
            />
          </div>
          <h3 className="font-pixel text-gold text-[11px]">{feature.title}</h3>
          <p className="font-silk text-parchment-light text-xs leading-relaxed text-center whitespace-pre-line">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </section>
  )
}

function Footer() {
  return (
    <footer className="flex items-center justify-between w-full h-12 px-12 bg-midnight">
      <span className="font-silk text-parchment-dark text-[10px]">
        © 2025 TREASURE HUNT — ALL RIGHTS RESERVED
      </span>
      <div className="flex gap-4">
        {['TWITTER', 'DISCORD', 'DOCS'].map((link) => (
          <a
            key={link}
            href="#"
            className="font-silk text-parchment text-[10px] hover:text-gold transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-ocean">
      <NavBar />
      <HeroSection />
      <GlobalStats />
      <Features />
      <Footer />
    </main>
  )
}
