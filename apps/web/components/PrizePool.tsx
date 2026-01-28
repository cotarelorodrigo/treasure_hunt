'use client'

import { motion } from 'framer-motion'
import { useTreasureHunt } from '@/hooks'
import { formatEth } from '@/lib/utils'

export function PrizePool() {
  const { prizePool, currentRound, totalAttempts } = useTreasureHunt()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      {/* Main Prize Display */}
      <div className="relative inline-block">
        {/* Glow effect */}
        <div className="absolute inset-0 blur-3xl bg-gold/30 animate-pulse" />
        
        {/* Prize amount */}
        <div className="relative">
          <p className="font-pixel text-parchment-light text-sm mb-2 tracking-widest">
            PRIZE POOL
          </p>
          <motion.p
            className="prize-pool"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 10,
            }}
          >
            ◎ {prizePool ? formatEth(prizePool, 4) : '0.0000'}
          </motion.p>
          <p className="font-silk text-parchment text-sm mt-2">ETH</p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-center gap-8 mt-8">
        <div className="text-center">
          <p className="font-pixel text-gold text-xl">
            {currentRound ? currentRound.toString() : '0'}
          </p>
          <p className="text-parchment-light text-xs mt-1">ROUND</p>
        </div>
        <div className="w-px bg-parchment/30" />
        <div className="text-center">
          <p className="font-pixel text-gold text-xl">
            {totalAttempts ? totalAttempts.toString() : '0'}
          </p>
          <p className="text-parchment-light text-xs mt-1">ATTEMPTS</p>
        </div>
      </div>
    </motion.div>
  )
}
