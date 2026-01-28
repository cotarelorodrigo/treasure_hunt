'use client'

import { useAccount } from 'wagmi'
import { motion } from 'framer-motion'
import { Button, Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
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
  } = useGameStore()

  const { maxUnlockedRadius } = usePlayerData(address)
  const cost = useRadiusCost(selectedRadiusTier)

  const radiusTiers = Object.entries(RADIUS_CONFIG) as [string, { km: number; label: string }][]

  const handleSearch = () => {
    if (!selectedCoordinates || !address) return
    setShowConfirmModal(true)
  }

  return (
    <Card variant="parchment" className="w-full">
      <CardHeader>
        <CardTitle>🧭 SEARCH SETTINGS</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Selected coordinates */}
        <div>
          <p className="text-xs text-pirate-black/60 mb-1">TARGET LOCATION</p>
          <div className="bg-parchment/50 border-2 border-pirate-black px-3 py-2">
            {selectedCoordinates ? (
              <p className="font-pixel text-xs text-pirate-black">
                {formatCoordinates(selectedCoordinates.latitude, selectedCoordinates.longitude)}
              </p>
            ) : (
              <p className="text-sm text-pirate-black/50 italic">Click on the map to select</p>
            )}
          </div>
        </div>

        {/* Radius selection */}
        <div>
          <p className="text-xs text-pirate-black/60 mb-2">SEARCH RADIUS</p>
          <div className="space-y-2">
            {radiusTiers.map(([tier, config]) => {
              const tierNum = Number(tier) as RadiusTier
              const isLocked = tierNum > maxUnlockedRadius
              const isSelected = selectedRadiusTier === tierNum

              return (
                <button
                  key={tier}
                  onClick={() => !isLocked && setSelectedRadiusTier(tierNum)}
                  disabled={isLocked}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2',
                    'border-2 transition-all',
                    isSelected
                      ? 'bg-gold border-pirate-black shadow-pixel-sm'
                      : 'bg-parchment-light border-parchment-dark hover:border-gold',
                    isLocked && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <span className="flex items-center gap-2">
                    {isLocked && <span>🔒</span>}
                    <span className={cn('font-pixel text-xs', isSelected ? 'text-pirate-black' : 'text-pirate-black/70')}>
                      {config.label}
                    </span>
                  </span>
                  <RadiusCostDisplay tier={tierNum} isSelected={isSelected} />
                </button>
              )
            })}
          </div>
          {maxUnlockedRadius < 4 && (
            <p className="text-xs text-pirate-black/50 mt-2 italic">
              Make more attempts to unlock larger radii
            </p>
          )}
        </div>

        {/* Total cost */}
        <div className="border-t-2 border-pirate-black/20 pt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-pirate-black/70">Total Cost:</span>
            <span className="font-pixel text-gold-dark text-lg">
              ◎ {cost ? formatEth(cost, 4) : '---'}
            </span>
          </div>

          {/* Search button */}
          <Button
            variant="gold"
            size="lg"
            className="w-full"
            onClick={handleSearch}
            disabled={!selectedCoordinates || !address || isSearching}
            isLoading={isSearching}
          >
            {!address ? 'Connect Wallet' : 'Search for Treasure'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function RadiusCostDisplay({ tier, isSelected }: { tier: RadiusTier; isSelected: boolean }) {
  const cost = useRadiusCost(tier)

  return (
    <span className={cn('text-xs', isSelected ? 'text-pirate-black' : 'text-pirate-black/50')}>
      ◎ {cost ? formatEth(cost, 4) : '---'}
    </span>
  )
}
