'use client'

import { Header } from '@/components'
import { useTreasureHunt } from '@/hooks'

// Mock data matching the pencil design
const MOCK_LEADERS = [
  { rank: 1, name: 'CaptainBlackbeard.eth', wins: 24, earnings: '42.8 ETH', biggest: '8.2 ETH' },
  { rank: 2, name: '0xDavy...Jones', wins: 18, earnings: '31.5 ETH', biggest: '6.1 ETH' },
  { rank: 3, name: 'PirateQueen.base', wins: 15, earnings: '22.1 ETH', biggest: '5.4 ETH' },
  { rank: 4, name: '0xSpar...row', wins: 11, earnings: '15.7 ETH', biggest: '4.9 ETH' },
  { rank: 5, name: 'AnchorAndy.eth', wins: 9, earnings: '11.2 ETH', biggest: '3.8 ETH' },
  { rank: 6, name: 'SilverHook.base', wins: 7, earnings: '8.9 ETH', biggest: '2.5 ETH' },
  { rank: 7, name: '0xRum...Runner', wins: 5, earnings: '6.3 ETH', biggest: '2.1 ETH' },
]

export default function LeaderboardPage() {
  const { currentRound, totalAttempts } = useTreasureHunt()

  const STATS = [
    { value: currentRound ? currentRound.toString() : '—', label: 'TOTAL ROUNDS' },
    { value: totalAttempts ? totalAttempts.toString() : '—', label: 'TOTAL SEARCHES' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[#0F2940]">
      <Header />

      <main className="flex-1 flex flex-col pt-[60px] md:pt-[52px]">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-2 px-12 pt-12 pb-8">
          <h1 className="font-pixel text-gold text-[32px] drop-shadow-[0_0_16px_rgba(244,208,63,0.27)]">
            HIGH SCORES
          </h1>
          <p className="font-pixel text-parchment text-[10px] tracking-[3px]">
            TOP TREASURE HUNTERS
          </p>
        </div>

        {/* Stats Row */}
        <div className="flex justify-center gap-6 px-12 pb-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 bg-shadow-dark border-2 border-gold-dark px-8 py-4"
            >
              <span className="font-pixel text-gold text-lg">{stat.value}</span>
              <span className="font-pixel text-parchment text-[7px]">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Leaderboard Table */}
        <div className="px-12 pt-6">
          {/* Table Header */}
          <div className="flex items-center h-11 px-4 bg-parchment">
            <span className="w-20 font-pixel text-gold text-[8px]">RANK</span>
            <span className="w-[300px] font-pixel text-gold text-[8px]">HUNTER</span>
            <span className="w-[100px] font-pixel text-gold text-[8px]">WINS</span>
            <span className="w-40 font-pixel text-gold text-[8px]">EARNINGS</span>
            <span className="w-40 font-pixel text-gold text-[8px]">BIGGEST WIN</span>
          </div>

          {/* Table Rows */}
          {MOCK_LEADERS.map((row, i) => {
            const isFirst = row.rank === 1
            const bgColor = isFirst
              ? 'bg-[#F4D03F22]'
              : i % 2 === 0
                ? 'bg-midnight'
                : 'bg-shadow-dark'
            const borderColor = isFirst ? 'border-gold-dark' : 'border-[#1A3050]'
            const textColor = isFirst ? 'text-gold' : 'text-parchment-light'
            const rankSize = isFirst ? 'text-sm' : 'text-xs'
            const height = isFirst ? 'h-[52px]' : 'h-12'

            return (
              <div
                key={row.rank}
                className={`flex items-center ${height} px-4 ${bgColor} border-b ${borderColor}`}
              >
                <span className={`w-20 font-pixel ${rankSize} ${textColor}`}>
                  #{row.rank}
                </span>
                <span className={`w-[300px] font-silk text-[13px] ${textColor}`}>
                  {row.name}
                </span>
                <span className={`w-[100px] font-pixel text-[11px] ${textColor}`}>
                  {row.wins}
                </span>
                <span className={`w-40 font-pixel text-[11px] ${textColor}`}>
                  {row.earnings}
                </span>
                <span className={`w-40 font-pixel text-[11px] ${textColor}`}>
                  {row.biggest}
                </span>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
