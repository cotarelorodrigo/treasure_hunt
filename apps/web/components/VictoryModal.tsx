'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useGameStore } from '@/lib/store'
import { useTreasureHunt } from '@/hooks'
import { formatEth } from '@/lib/utils'

export function VictoryModal() {
  const {
    showResultModal,
    setShowResultModal,
    lastSearchResult,
  } = useGameStore()

  const { prizePool } = useTreasureHunt()

  const isOpen = showResultModal && lastSearchResult === 'win'

  const handleClaim = () => {
    // TODO: integrate claim transaction
    setShowResultModal(false)
  }

  const prizeDisplay = prizePool !== undefined ? formatEth(prizePool, 4) : '...'

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2940] overflow-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="flex flex-col items-center gap-6 px-12 py-16 max-w-[95vw]"
          >
            {/* Confetti row */}
            <div className="flex items-center gap-3">
              <CoinIcon size={32} />
              <CoinIcon size={24} />
              <span className="font-silk text-gold text-[28px]">★</span>
              <CoinIcon size={28} />
              <span className="font-silk text-gold-light text-xl">★</span>
              <CoinIcon size={32} />
            </div>

            {/* Open Chest */}
            <div className="w-[240px] h-[240px] border-[3px] border-gold bg-midnight flex items-center justify-center shadow-[0_0_40px_rgba(244,208,63,0.4)]">
              <span className="text-8xl">🏆</span>
            </div>

            {/* Title */}
            <h1 className="font-pixel text-gold text-[32px] text-center drop-shadow-[0_0_24px_rgba(244,208,63,0.4)]">
              TREASURE FOUND!
            </h1>

            {/* Subtitle */}
            <p className="font-pixel text-parchment-light text-[10px] tracking-[2px] text-center">
              X MARKS THE SPOT — YOU DID IT, CAPTAIN!
            </p>

            {/* Prize Amount Card */}
            <div className="flex flex-col items-center gap-2 bg-shadow-dark border-[3px] border-gold px-12 py-6 shadow-[0_0_20px_rgba(244,208,63,0.27)]">
              <span className="font-pixel text-parchment text-[10px]">YOU WON</span>
              <span className="font-pixel text-gold text-5xl drop-shadow-[0_0_30px_rgba(244,208,63,0.4)]">
                {prizeDisplay} ETH
              </span>
              <span className="font-silk text-parchment-light text-sm">
                ≈ $42,500 USD
              </span>
            </div>

            {/* Treasure Location Revealed */}
            <div className="flex flex-col items-center gap-2">
              <span className="font-pixel text-parchment text-[8px]">
                TREASURE LOCATION REVEALED
              </span>
              <div className="relative w-[400px] h-[180px] border-2 border-gold-dark bg-midnight overflow-hidden">
                <div className="absolute inset-0 bg-ocean/30" />
                {/* Grid */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'linear-gradient(rgba(244,208,63,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(244,208,63,0.3) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }} />
                {/* Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border-2 border-gold-dark bg-gold/30 flex items-center justify-center">
                  <span className="font-pixel text-gold text-sm">✕</span>
                </div>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1DA1F2] border-2 border-[#1A8CD8] hover:brightness-110 transition">
                <span className="font-pixel text-white text-[9px]">SHARE ON X</span>
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-accent-purple border-2 border-[#7D3C98] hover:brightness-110 transition">
                <span className="font-pixel text-white text-[9px]">SHARE ON FARCASTER</span>
              </button>
            </div>

            {/* Claim Button */}
            <button
              onClick={handleClaim}
              className="relative w-[360px] h-[64px] group"
            >
              <div className="absolute inset-0 top-1 left-1 bg-gold-dark" />
              <div className="absolute inset-0 flex items-center justify-center bg-gold border-[3px] border-pirate-black group-active:translate-x-1 group-active:translate-y-1 transition-transform">
                <span className="font-pixel text-pirate-black text-sm">CLAIM TREASURE</span>
              </div>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function CoinIcon({ size }: { size: number }) {
  return (
    <div
      className="border-2 border-gold-dark bg-gold/30 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <span className="text-xs">🪙</span>
    </div>
  )
}
