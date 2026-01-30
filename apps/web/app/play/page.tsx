'use client'

import { GameHeader } from '@/components/GameHeader'
import { GameMap, SearchPanel, ConfirmSearchModal, FailedResultModal, VictoryModal } from '@/components'

export default function PlayPage() {
  return (
    <div className="h-screen flex flex-col bg-midnight">
      <GameHeader />

      {/* Main game area */}
      <main className="flex-1 flex flex-col lg:flex-row gap-4 p-4 min-h-0">
        {/* Map Section */}
        <div className="flex-1 min-h-[50vh] lg:min-h-0 relative border-[3px] border-gold-dark bg-midnight">
          <GameMap />
        </div>

        {/* Side Panel */}
        <aside className="w-full lg:w-[380px] shrink-0">
          <SearchPanel />
        </aside>
      </main>

      {/* Modals */}
      <ConfirmSearchModal />
      <FailedResultModal />
      <VictoryModal />
    </div>
  )
}
