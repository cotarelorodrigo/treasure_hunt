'use client'

import { useAccount } from 'wagmi'
import { useGameStore, RADIUS_CONFIG, type RadiusTier } from '@/lib/store'
import { usePlayerData, useRadiusCost } from '@/hooks'
import { formatEth, formatCoordinates, cn } from '@/lib/utils'

export function SearchPanel() {
  const { address } = useAccount()
  const {
    selectedCoordinates,
    selectedRadiusTier,
    setSelectedRadiusTier,
    setShowConfirmModal,
    isSearching,
    playerAttempts,
  } = useGameStore()

  const { maxUnlockedRadius } = usePlayerData(address)
  const cost = useRadiusCost(selectedRadiusTier)

  const handleSearch = () => {
    if (!selectedCoordinates || !address) return
    setShowConfirmModal(true)
  }

  // Map design radius tiers: small (5 tiles), medium (15 tiles), large (30 tiles)
  const designTiers: { tier: RadiusTier; label: string }[] = [
    { tier: 0, label: 'SMALL (5 tiles)' },
    { tier: 1, label: 'MEDIUM (15 tiles)' },
    { tier: 2, label: 'LARGE (30 tiles)' },
  ]

  return (
    <div className="flex flex-col h-full bg-shadow-dark border-[3px] border-gold-dark overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-center h-12 px-4 bg-parchment">
        <span className="font-pixel text-gold text-[10px]">CAPTAIN&apos;S PANEL</span>
      </div>

      {/* Coordinates */}
      <div className="p-4 space-y-3">
        <span className="font-pixel text-parchment text-[8px]">SELECTED COORDINATES</span>
        <div className="flex gap-3">
          <CoordField
            label="X"
            value={selectedCoordinates ? selectedCoordinates.latitude.toFixed(2) : '---'}
          />
          <CoordField
            label="Y"
            value={selectedCoordinates ? selectedCoordinates.longitude.toFixed(2) : '---'}
          />
        </div>
      </div>

      {/* Divider */}
      <div className="h-0.5 bg-gold-dark" />

      {/* Search Radius */}
      <div className="p-4 space-y-3">
        <span className="font-pixel text-parchment text-[8px]">SEARCH RADIUS</span>
        <div className="space-y-3">
          {designTiers.map(({ tier, label }) => {
            const isSelected = selectedRadiusTier === tier
            const isLocked = tier > maxUnlockedRadius
            const tierCost = <RadiusCostDisplay tier={tier} address={address} />

            return (
              <button
                key={tier}
                onClick={() => !isLocked && setSelectedRadiusTier(tier)}
                disabled={isLocked}
                className={cn(
                  'w-full flex items-center justify-between px-3 h-9 border-2 transition-all',
                  isSelected
                    ? 'bg-gold border-gold-dark'
                    : 'bg-midnight border-parchment-dark hover:border-gold-dark',
                  isLocked && 'opacity-50 cursor-not-allowed'
                )}
              >
                <span className={cn(
                  'font-silk text-[11px]',
                  isSelected ? 'text-pirate-black' : 'text-parchment-light'
                )}>
                  {isLocked ? '🔒 ' : ''}{label}
                </span>
                <span className={cn(
                  'font-pixel text-[8px]',
                  isSelected ? 'text-pirate-black' : 'text-parchment'
                )}>
                  {tierCost}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Divider */}
      <div className="h-0.5 bg-gold-dark" />

      {/* Total Cost */}
      <div className="p-4 space-y-2">
        <span className="font-pixel text-parchment text-[8px]">TOTAL COST</span>
        <p className="font-pixel text-gold text-xl drop-shadow-[0_0_10px_rgba(244,208,63,0.27)]">
          {cost ? `${formatEth(cost, 2)} ETH` : '0.05 ETH'}
        </p>
        <p className="font-silk text-parchment-dark text-[11px]">
          ≈ $170 USD
        </p>
      </div>

      {/* Search Button */}
      <div className="px-4 pb-4">
        <button
          onClick={handleSearch}
          disabled={!selectedCoordinates || !address || isSearching}
          className="relative w-full h-[52px] disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {/* Shadow layer */}
          <div className="absolute inset-0 top-1 left-1 bg-gold-dark" />
          {/* Face layer */}
          <div className="absolute inset-0 -top-0 -left-0 flex items-center justify-center bg-gold border-[3px] border-pirate-black group-active:translate-x-1 group-active:translate-y-1 transition-transform">
            <span className="font-pixel text-pirate-black text-[11px]">
              {isSearching ? 'SEARCHING...' : !address ? 'CONNECT WALLET' : 'SEARCH FOR TREASURE'}
            </span>
          </div>
        </button>
      </div>

      {/* Divider */}
      <div className="h-0.5 bg-gold-dark" />

      {/* Search History */}
      <div className="p-4 space-y-2 flex-1">
        <span className="font-pixel text-parchment text-[8px]">SEARCH HISTORY</span>
        <div className="space-y-2">
          {playerAttempts.length === 0 ? (
            <>
              <HistoryRow coord="B-12, C-8" result="miss" />
              <HistoryRow coord="F-31, A-5" result="miss" />
              <HistoryRow coord="D-22, G-14" result="close" />
            </>
          ) : (
            playerAttempts.slice(0, 5).map((attempt, i) => (
              <HistoryRow
                key={attempt.id}
                coord={formatCoordinates(attempt.coordinates.latitude, attempt.coordinates.longitude)}
                result={attempt.found ? 'hit' : 'miss'}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

function CoordField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 space-y-1">
      <span className="font-pixel text-parchment-dark text-[8px]">{label}</span>
      <div className="flex items-center h-9 px-3 bg-midnight border-2 border-parchment">
        <span className="font-pixel text-gold text-xs">{value}</span>
      </div>
    </div>
  )
}

function RadiusCostDisplay({ tier, address }: { tier: RadiusTier; address?: `0x${string}` }) {
  const cost = useRadiusCost(tier, address)
  return <>{cost ? `${formatEth(cost, 2)} ETH` : '---'}</>
}

function HistoryRow({ coord, result }: { coord: string; result: 'miss' | 'close' | 'hit' }) {
  const badges = {
    miss: { icon: '✗', label: 'MISS', bg: 'bg-[#2D1117]', text: 'text-[#E74C3C]', border: 'border-pirate-red' },
    close: { icon: '!', label: 'CLOSE', bg: 'bg-[#2D2800]', text: 'text-[#F1C40F]', border: 'border-[#F1C40F]' },
    hit: { icon: '✓', label: 'HIT', bg: 'bg-[#0D2818]', text: 'text-pirate-green', border: 'border-pirate-green' },
  }
  const badge = badges[result]

  return (
    <div className="flex items-center justify-between h-10 px-2.5 bg-midnight border border-[#1A3050]">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 border-2 border-gold-dark bg-gold/20" />
        <span className="font-silk text-parchment-light text-[10px]">{coord}</span>
      </div>
      <div className={cn('flex items-center gap-1.5 px-3 py-1.5 border-2', badge.bg, badge.border)}>
        <span className={cn('font-silk text-xs', badge.text)}>{badge.icon}</span>
        <span className={cn('font-pixel text-[8px]', badge.text)}>{badge.label}</span>
      </div>
    </div>
  )
}
