'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useTreasureHunt } from '@/hooks'
import { formatEth } from '@/lib/utils'

export function Header() {
  const { prizePool } = useTreasureHunt()

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-ocean-dark/95 backdrop-blur border-b-4 border-pirate-black">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏴‍☠️</span>
          <h1 className="font-pixel text-gold text-sm md:text-base text-pixel-shadow">
            TREASURE HUNT
          </h1>
        </div>

        {/* Prize Pool - Center */}
        <div className="hidden md:flex items-center gap-2 bg-ocean/50 px-4 py-2 border-2 border-gold">
          <span className="text-parchment-light text-sm">PRIZE:</span>
          <span className="font-pixel text-gold text-lg animate-pulse-gold">
            ◎ {prizePool ? formatEth(prizePool, 4) : '---'}
          </span>
        </div>

        {/* Wallet */}
        <ConnectButton.Custom>
          {({
            account,
            chain,
            openAccountModal,
            openChainModal,
            openConnectModal,
            mounted,
          }) => {
            const ready = mounted
            const connected = ready && account && chain

            return (
              <div
                {...(!ready && {
                  'aria-hidden': true,
                  style: {
                    opacity: 0,
                    pointerEvents: 'none',
                    userSelect: 'none',
                  },
                })}
              >
                {(() => {
                  if (!connected) {
                    return (
                      <button
                        onClick={openConnectModal}
                        className="btn-pixel-gold text-xs"
                      >
                        Connect
                      </button>
                    )
                  }

                  if (chain.unsupported) {
                    return (
                      <button
                        onClick={openChainModal}
                        className="btn-pixel bg-pirate-red text-white text-xs"
                      >
                        Wrong Network
                      </button>
                    )
                  }

                  return (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={openChainModal}
                        className="hidden sm:flex items-center gap-1 px-2 py-1 bg-ocean border-2 border-parchment text-parchment-light text-xs"
                      >
                        {chain.hasIcon && chain.iconUrl && (
                          <img
                            alt={chain.name ?? 'Chain'}
                            src={chain.iconUrl}
                            className="w-4 h-4"
                          />
                        )}
                      </button>

                      <button
                        onClick={openAccountModal}
                        className="btn-pixel-wood text-xs"
                      >
                        {account.displayName}
                      </button>
                    </div>
                  )
                })()}
              </div>
            )
          }}
        </ConnectButton.Custom>
      </div>

      {/* Mobile Prize Pool */}
      <div className="md:hidden border-t-2 border-pirate-black bg-ocean/30 py-2 px-4 flex justify-center">
        <div className="flex items-center gap-2">
          <span className="text-parchment-light text-xs">PRIZE POOL:</span>
          <span className="font-pixel text-gold text-sm">
            ◎ {prizePool ? formatEth(prizePool, 4) : '---'}
          </span>
        </div>
      </div>
    </header>
  )
}
