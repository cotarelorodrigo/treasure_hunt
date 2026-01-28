'use client'

import { useAccount } from 'wagmi'
import { Modal, ModalTitle, ModalActions, Button } from '@/components/ui'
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

  return (
    <Modal
      isOpen={showConfirmModal}
      onClose={() => !isSearching && setShowConfirmModal(false)}
      showCloseButton={!isSearching}
    >
      <ModalTitle>⚓ Confirm Search</ModalTitle>

      <div className="space-y-4">
        {/* Location */}
        <div className="bg-parchment/30 border-2 border-pirate-black p-3">
          <p className="text-xs text-pirate-black/60 mb-1">Target Location</p>
          {selectedCoordinates && (
            <p className="font-pixel text-xs text-pirate-black">
              {formatCoordinates(selectedCoordinates.latitude, selectedCoordinates.longitude)}
            </p>
          )}
        </div>

        {/* Radius */}
        <div className="bg-parchment/30 border-2 border-pirate-black p-3">
          <p className="text-xs text-pirate-black/60 mb-1">Search Radius</p>
          <p className="font-pixel text-sm text-pirate-black">{radiusConfig.label}</p>
        </div>

        {/* Cost breakdown */}
        <div className="border-t-2 border-dashed border-pirate-black/30 pt-4">
          <div className="flex justify-between items-center">
            <span className="text-pirate-black/70">Search Cost:</span>
            <span className="font-pixel text-gold-dark">◎ {cost ? formatEth(cost, 4) : '---'}</span>
          </div>
        </div>

        {/* Warning */}
        <p className="text-xs text-pirate-black/60 italic">
          ⚠️ This will send a transaction. If you don&apos;t find the treasure, your payment will be
          added to the prize pool.
        </p>
      </div>

      <ModalActions>
        <Button
          variant="wood"
          onClick={() => setShowConfirmModal(false)}
          disabled={isPending || isConfirming}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          variant="gold"
          onClick={handleConfirm}
          disabled={isPending || isConfirming}
          isLoading={isPending || isConfirming}
          className="flex-1"
        >
          {isPending ? 'Confirm in Wallet' : isConfirming ? 'Searching...' : 'Hunt!'}
        </Button>
      </ModalActions>
    </Modal>
  )
}
