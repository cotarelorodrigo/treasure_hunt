'use client'

import { useAccount } from 'wagmi'
import { AnimatePresence, motion } from 'framer-motion'
import { useGameStore, RADIUS_CONFIG } from '@/lib/store'
import { useRadiusCost, useSearch } from '@/hooks'
import { formatEth, formatCoordinates } from '@/lib/utils'

export function ConfirmSearchModal() {
  const { address } = useAccount()
  const {
    selectedCoordinates,
    selectedRadiusTier,
    showConfirmModal,
    setShowConfirmModal,
    isSearching,
  } = useGameStore()

  const cost = useRadiusCost(selectedRadiusTier)
  const { search, isPending, isConfirming } = useSearch()

  const handleConfirm = async () => {
    if (!selectedCoordinates || !cost || !address) return
    await search(
      selectedCoordinates.latitude,
      selectedCoordinates.longitude,
      selectedRadiusTier,
      cost
    )
  }

  const radiusConfig = RADIUS_CONFIG[selectedRadiusTier]
  const coordsDisplay = selectedCoordinates
    ? formatCoordinates(selectedCoordinates.latitude, selectedCoordinates.longitude)
    : '---'
  const costDisplay = cost ? `${formatEth(cost, 2)} ETH` : '---'
  const busy = isPending || isConfirming

  // Map tier to design labels
  const tierLabels: Record<number, string> = {
    0: 'Small (5 tiles)',
    1: 'Medium (15 tiles)',
    2: 'Large (30 tiles)',
    3: 'XL (50 tiles)',
    4: 'XXL (100 tiles)',
  }

  return (
    <AnimatePresence>
      {showConfirmModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1E30CC]"
          onClick={() => !isSearching && setShowConfirmModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[520px] h-[560px] max-w-[95vw]"
          >
            {/* Shadow */}
            <div className="absolute inset-0 top-1.5 left-1.5 bg-black/50" />

            {/* Outer wood border */}
            <div className="absolute inset-0 bg-parchment" />

            {/* Inner content area */}
            <div className="absolute inset-[6px] flex flex-col bg-parchment-light border-2 border-parchment-dark">
              {/* Header */}
              <div className="flex items-center justify-between h-12 px-5 bg-parchment">
                <span className="font-pixel text-gold text-[11px]">CONFIRM SEARCH</span>
                <button
                  onClick={() => !isSearching && setShowConfirmModal(false)}
                  disabled={busy}
                  className="font-pixel text-parchment-light text-[11px] hover:text-gold transition-colors disabled:opacity-50"
                >
                  X
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 flex flex-col gap-4 p-5">
                {/* Mini Map Preview */}
                <div className="relative w-full h-[200px] bg-midnight border-2 border-gold-dark overflow-hidden">
                  <div className="absolute inset-0 bg-ocean/30" />
                  {/* Radius circle indicator */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] rounded-full border-2 border-gold bg-[#F4D03F15]" />
                  {/* Pin */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-gold-dark bg-gold/30 flex items-center justify-center">
                    <span className="font-pixel text-gold text-sm">✕</span>
                  </div>
                  {/* Grid lines */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'linear-gradient(rgba(244,208,63,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(244,208,63,0.3) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }} />
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-2">
                  <span className="font-pixel text-parchment text-[8px]">COST BREAKDOWN</span>

                  <CostRow label="Coordinates" value={coordsDisplay} />
                  <CostRow label="Search Radius" value={tierLabels[selectedRadiusTier] ?? radiusConfig.label} />
                  <CostRow label="TOTAL COST" value={costDisplay} highlight />
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Action Buttons */}
                <div className="flex gap-3 justify-end">
                  {/* Cancel */}
                  <button
                    onClick={() => setShowConfirmModal(false)}
                    disabled={busy}
                    className="relative w-[204px] h-[52px] disabled:opacity-50 group"
                  >
                    <div className="absolute inset-0 top-1 left-1 bg-[#3D1E0C]" />
                    <div className="absolute inset-0 flex items-center justify-center bg-parchment border-[3px] border-pirate-black group-active:translate-x-1 group-active:translate-y-1 transition-transform">
                      <span className="font-pixel text-parchment-light text-[11px]">CANCEL</span>
                    </div>
                  </button>

                  {/* Hunt Treasure */}
                  <button
                    onClick={handleConfirm}
                    disabled={busy}
                    className="relative w-[204px] h-[52px] disabled:opacity-50 group"
                  >
                    <div className="absolute inset-0 top-1 left-1 bg-gold-dark" />
                    <div className="absolute inset-0 flex items-center justify-center bg-gold border-[3px] border-pirate-black group-active:translate-x-1 group-active:translate-y-1 transition-transform">
                      <span className="font-pixel text-pirate-black text-[11px]">
                        {isPending ? 'CONFIRM IN WALLET' : isConfirming ? 'SEARCHING...' : 'HUNT TREASURE'}
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Corner rivets */}
            <Rivet className="top-[3px] left-[3px]" />
            <Rivet className="top-[3px] right-[3px]" />
            <Rivet className="bottom-[3px] left-[3px]" />
            <Rivet className="bottom-[3px] right-[3px]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function CostRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between px-3 py-1.5 ${
        highlight
          ? 'bg-[#E8C97A] border-2 border-gold-dark'
          : 'bg-[#F0D9B0] border border-parchment-dark'
      }`}
    >
      <span className={`${highlight ? 'font-pixel text-[9px]' : 'font-silk text-[11px]'} text-parchment`}>
        {label}
      </span>
      <span className={`${highlight ? 'font-pixel text-[9px]' : 'font-silk text-[11px]'} text-parchment`}>
        {value}
      </span>
    </div>
  )
}

function Rivet({ className }: { className: string }) {
  return (
    <div className={`absolute w-3.5 h-3.5 rounded-full bg-gold border-2 border-gold-dark ${className}`} />
  )
}
