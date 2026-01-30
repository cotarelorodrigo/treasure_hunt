'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useGameStore } from '@/lib/store'
import { useTreasureHunt, usePlayerData } from '@/hooks'
import { useAccount } from 'wagmi'
import { formatEth } from '@/lib/utils'

export function FailedResultModal() {
  const { address } = useAccount()
  const {
    showResultModal,
    setShowResultModal,
    lastSearchResult,
    setShowConfirmModal,
  } = useGameStore()

  const { prizePool } = useTreasureHunt()
  const { attemptCount } = usePlayerData(address)

  const isOpen = showResultModal && lastSearchResult === 'lose'

  const handleTryAgain = () => {
    setShowResultModal(false)
    setShowConfirmModal(true)
  }

  const handleBackToMap = () => {
    setShowResultModal(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2940]"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="flex flex-col items-center gap-8 px-12 py-20 max-w-[95vw]"
          >
            {/* Empty Chest Image */}
            <div className="w-[200px] h-[200px] border-[3px] border-gold-dark bg-midnight flex items-center justify-center">
              <span className="text-7xl">📦</span>
            </div>

            {/* Skull Icon */}
            <div className="w-12 h-12 border-2 border-gold-dark bg-midnight flex items-center justify-center">
              <span className="text-2xl">☠️</span>
            </div>

            {/* Title */}
            <h1 className="font-pixel text-pirate-red text-xl text-center">
              NO TREASURE HERE, MATEY!
            </h1>

            {/* Message */}
            <p className="font-silk text-parchment-light text-sm text-center leading-relaxed max-w-[600px]">
              Arrr! The seas be cruel today.
              <br />
              Your search came up empty-handed.
              <br />
              But the treasure still awaits a worthy pirate!
            </p>

            {/* Prize Pool Section */}
            <div className="flex flex-col items-center gap-2 bg-shadow-dark border-2 border-gold-dark px-10 py-5">
              <span className="font-pixel text-parchment text-[9px]">
                PRIZE POOL GREW BY
              </span>
              <span className="font-pixel text-gold text-[28px] drop-shadow-[0_0_16px_rgba(244,208,63,0.27)]">
                +0.05 ETH
              </span>
              <span className="font-silk text-parchment-light text-xs">
                New Total: {prizePool ? `${formatEth(prizePool, 2)} ETH` : '---'}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              {/* Try Again */}
              <button
                onClick={handleTryAgain}
                className="relative w-[260px] h-[56px] group"
              >
                <div className="absolute inset-0 top-1 left-1 bg-gold-dark" />
                <div className="absolute inset-0 flex items-center justify-center bg-gold border-[3px] border-pirate-black group-active:translate-x-1 group-active:translate-y-1 transition-transform">
                  <span className="font-pixel text-pirate-black text-[13px]">TRY AGAIN</span>
                </div>
              </button>

              {/* Back to Map */}
              <button
                onClick={handleBackToMap}
                className="relative w-[204px] h-[52px] group"
              >
                <div className="absolute inset-0 top-1 left-1 bg-[#3D1E0C]" />
                <div className="absolute inset-0 flex items-center justify-center bg-parchment border-[3px] border-pirate-black group-active:translate-x-1 group-active:translate-y-1 transition-transform">
                  <span className="font-pixel text-parchment-light text-[11px]">BACK TO MAP</span>
                </div>
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-12">
              <div className="flex flex-col items-center gap-1">
                <span className="font-pixel text-gold text-xl">
                  {attemptCount ? String(attemptCount) : '0'}
                </span>
                <span className="font-pixel text-parchment-dark text-[7px]">ATTEMPTS</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="font-pixel text-gold text-xl">0.12 ETH</span>
                <span className="font-pixel text-parchment-dark text-[7px]">TOTAL SPENT</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
