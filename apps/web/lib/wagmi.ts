import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { base, baseSepolia } from 'wagmi/chains'

export const config = getDefaultConfig({
  appName: 'Treasure Hunt',
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || 'YOUR_PROJECT_ID',
  chains: [
    // Use Base Sepolia for development/testing
    ...(process.env.NODE_ENV === 'development' ? [baseSepolia] : []),
    // Use Base mainnet for production
    base,
  ],
  ssr: true,
})

// Contract addresses per chain
export const CONTRACT_ADDRESSES = {
  [baseSepolia.id]: {
    treasureHunt: (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS_BASE_SEPOLIA ||
      '0x0000000000000000000000000000000000000000') as `0x${string}`,
  },
  [base.id]: {
    treasureHunt: '0x0000000000000000000000000000000000000000' as `0x${string}`,
  },
}

// Get contract address for current chain
export function getContractAddress(chainId: number) {
  return CONTRACT_ADDRESSES[chainId as keyof typeof CONTRACT_ADDRESSES]?.treasureHunt
}
