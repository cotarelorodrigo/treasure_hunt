'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useTreasureHunt } from '@/hooks'
import { formatEth, truncateAddress } from '@/lib/utils'

export function GameHeader() {
  const { prizePool } = useTreasureHunt()

  return (
    <header className="flex items-center justify-between h-16 px-8 bg-shadow-dark border-b-2 border-gold-dark">
      {/* Left - Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 border-2 border-gold-dark bg-gold/20 flex items-center justify-center">
          <span className="text-lg">🏴‍☠️</span>
        </div>
        <span className="font-pixel text-gold text-[11px]">TREASURE HUNT</span>
      </div>

      {/* Center - Prize Pool */}
      <div className="flex items-center gap-2 bg-midnight px-4 py-1.5 border-2 border-gold-dark">
        <span className="text-2xl">💰</span>
        <span className="font-pixel text-parchment text-[8px]">PRIZE POOL:</span>
        <span className="font-pixel text-gold text-xs drop-shadow-[0_0_8px_rgba(244,208,63,0.27)]">
          {prizePool !== undefined ? `${formatEth(prizePool, 4)} ETH` : '...'}
        </span>
      </div>

      {/* Right - Wallet & Network */}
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
              className="flex items-center gap-3"
              {...(!ready && {
                'aria-hidden': true,
                style: { opacity: 0, pointerEvents: 'none', userSelect: 'none' },
              })}
            >
              {!connected ? (
                <button
                  onClick={openConnectModal}
                  className="font-pixel text-[8px] text-gold bg-midnight px-4 py-2 border-2 border-gold-dark hover:bg-gold/10 transition-colors"
                >
                  CONNECT WALLET
                </button>
              ) : (
                <>
                  {/* Wallet indicator */}
                  <div className="w-7 h-7 rounded-full bg-pirate-green border-2 border-[#27AE60]" />
                  <button
                    onClick={openAccountModal}
                    className="font-silk text-parchment-light text-xs"
                  >
                    {account.displayName}
                  </button>

                  {/* Network badge */}
                  <button
                    onClick={openChainModal}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0A1E3D] border-2 border-accent-cyan"
                  >
                    <span className="font-silk text-accent-cyan text-xs">i</span>
                    <span className="font-pixel text-accent-cyan text-[8px]">BASE</span>
                  </button>
                </>
              )}
            </div>
          )
        }}
      </ConnectButton.Custom>
    </header>
  )
}
