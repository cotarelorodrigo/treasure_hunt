'use client'

import Link from 'next/link'
import { Header } from '@/components'

const STEPS = [
  {
    num: 1,
    title: 'CONNECT YOUR WALLET',
    desc: 'Connect your Web3 wallet to enter the\ntreasure hunt. Supports MetaMask, Coinbase\nWallet, and WalletConnect.',
    emoji: '🦊',
  },
  {
    num: 2,
    title: 'CHOOSE YOUR COORDINATES',
    desc: 'Click on the treasure map to select where\nyou think the treasure is buried. Choose\nwisely — X marks the spot!',
    emoji: '🗺️',
  },
  {
    num: 3,
    title: 'SELECT SEARCH RADIUS',
    desc: 'Pick your search radius: Small (5 tiles),\nMedium (15 tiles), or Large (30 tiles).\nBigger radius = higher cost but better odds!',
    emoji: '🔍',
  },
  {
    num: 4,
    title: 'SEARCH FOR TREASURE',
    desc: 'Pay the search fee and the blockchain\nreveals if treasure is within your radius.\nYour fee adds to the prize pool!',
    emoji: '⛏️',
  },
  {
    num: 5,
    title: 'CLAIM YOUR TREASURE!',
    desc: 'Find the treasure and win the entire prize\npool! The treasure location resets and a\nnew round begins. Winner takes all!',
    emoji: '🏆',
  },
]

const MECHANICS = [
  {
    icon: '💰',
    title: 'PRIZE POOL',
    desc: 'Every search fee goes\ninto the prize pool.\nWinner takes all!',
  },
  {
    icon: '🎲',
    title: 'PROVABLY FAIR',
    desc: 'Treasure location set by\nVRF randomness. Fully\non-chain and verifiable.',
  },
  {
    icon: '🔄',
    title: 'NEW ROUNDS',
    desc: 'After each win, a new\nround starts with fresh\ntreasure location.',
  },
]

export default function HowToPlayPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0F2940]">
      <Header />

      <main className="flex-1 flex flex-col pt-[60px] md:pt-[52px]">
        {/* Header */}
        <div className="flex flex-col items-center gap-2 px-12 pt-12 pb-6">
          <h1 className="font-pixel text-gold text-[32px] drop-shadow-[0_0_16px_rgba(244,208,63,0.27)]">
            HOW TO PLAY
          </h1>
          <p className="font-pixel text-parchment text-[10px] tracking-[2px]">
            A PIRATE&apos;S GUIDE TO TREASURE HUNTING
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-6 px-16">
          {STEPS.map((step) => (
            <div key={step.num} className="flex items-center gap-6">
              {/* Number badge */}
              <div className="w-20 h-20 shrink-0 flex items-center justify-center bg-gold border-[3px] border-gold-dark">
                <span className="font-pixel text-pirate-black text-[32px]">{step.num}</span>
              </div>

              {/* Image placeholder */}
              <div className="w-40 h-[120px] shrink-0 border-2 border-gold-dark bg-midnight flex items-center justify-center">
                <span className="text-5xl">{step.emoji}</span>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2">
                <span className="font-pixel text-gold text-xs">{step.title}</span>
                <p className="font-silk text-parchment-light text-[13px] leading-[1.5] whitespace-pre-line">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Game Mechanics */}
        <div className="flex flex-col gap-6 px-16 pt-6">
          <h2 className="font-pixel text-gold text-sm tracking-[2px]">GAME MECHANICS</h2>

          <div className="flex gap-5">
            {MECHANICS.map((mech) => (
              <div
                key={mech.title}
                className="flex-1 flex flex-col items-center gap-3 bg-shadow-dark border-2 border-gold-dark p-5"
              >
                <div className="w-10 h-10 border-2 border-gold-dark bg-gold/20 flex items-center justify-center">
                  <span className="text-xl">{mech.icon}</span>
                </div>
                <span className="font-pixel text-gold text-[9px]">{mech.title}</span>
                <p className="font-silk text-parchment-light text-[11px] leading-[1.5] text-center whitespace-pre-line">
                  {mech.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4 bg-shadow-dark px-12 py-8 mt-6">
          <span className="font-pixel text-gold text-xl">READY TO HUNT?</span>
          <Link href="/play" className="relative w-80 h-[60px] block group">
            <div className="absolute inset-0 top-1 left-1 bg-gold-dark" />
            <div className="absolute inset-0 flex items-center justify-center bg-gold border-[3px] border-pirate-black group-active:translate-x-1 group-active:translate-y-1 transition-transform">
              <span className="font-pixel text-pirate-black text-[13px]">START HUNTING</span>
            </div>
          </Link>
        </div>
      </main>
    </div>
  )
}
