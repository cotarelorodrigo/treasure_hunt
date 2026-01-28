'use client'

import { useAccount } from 'wagmi'
import { redirect } from 'next/navigation'
import { Header, GameMap, SearchPanel, ConfirmSearchModal } from '@/components'

export default function PlayPage() {
  const { isConnected } = useAccount()

  // Redirect to home if not connected
  // Note: This check happens client-side, you might want to handle this differently
  // For better UX, show a connect prompt instead of redirecting

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Main game area */}
      <main className="flex-1 pt-[60px] md:pt-[52px] flex flex-col lg:flex-row">
        {/* Map Section */}
        <div className="flex-1 h-[50vh] lg:h-auto relative">
          <GameMap />
        </div>

        {/* Sidebar / Bottom Panel */}
        <aside className="w-full lg:w-[380px] bg-ocean-dark border-t-4 lg:border-t-0 lg:border-l-4 border-pirate-black p-4 overflow-auto">
          <SearchPanel />

          {/* Recent activity - placeholder */}
          <div className="mt-4 p-4 bg-ocean/50 border-2 border-parchment/20">
            <h3 className="font-pixel text-parchment text-xs mb-3">📜 RECENT ATTEMPTS</h3>
            <div className="space-y-2">
              <p className="text-parchment/50 text-xs italic text-center py-4">
                Your search history will appear here
              </p>
            </div>
          </div>
        </aside>
      </main>

      {/* Modals */}
      <ConfirmSearchModal />
    </div>
  )
}
