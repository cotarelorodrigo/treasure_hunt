'use client'

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { useChainId } from 'wagmi'
import { parseEther } from 'viem'
import { TREASURE_HUNT_ABI } from '@/lib/abi'
import { getContractAddress } from '@/lib/wagmi'
import { useGameStore, type RadiusTier } from '@/lib/store'
import { coordsToContract } from '@/lib/utils'

export function useTreasureHunt() {
  const chainId = useChainId()
  const contractAddress = getContractAddress(chainId) as `0x${string}` | undefined

  // Read prize pool
  const { data: prizePool, refetch: refetchPrizePool } = useReadContract({
    address: contractAddress,
    abi: TREASURE_HUNT_ABI,
    functionName: 'prizePool',
    query: {
      refetchInterval: 10000, // Refresh every 10s
    },
  })

  // Read current round
  const { data: currentRound } = useReadContract({
    address: contractAddress,
    abi: TREASURE_HUNT_ABI,
    functionName: 'currentRound',
  })

  // Read total attempts
  const { data: totalAttempts, refetch: refetchTotalAttempts } = useReadContract({
    address: contractAddress,
    abi: TREASURE_HUNT_ABI,
    functionName: 'totalAttempts',
    query: {
      refetchInterval: 10000,
    },
  })

  // Read base cost
  const { data: baseCost } = useReadContract({
    address: contractAddress,
    abi: TREASURE_HUNT_ABI,
    functionName: 'baseCost',
  })

  return {
    prizePool: prizePool as bigint | undefined,
    currentRound: currentRound as bigint | undefined,
    totalAttempts: totalAttempts as bigint | undefined,
    baseCost: baseCost as bigint | undefined,
    refetchPrizePool,
    refetchTotalAttempts,
    contractAddress,
  }
}

export function usePlayerData(address: `0x${string}` | undefined) {
  const chainId = useChainId()
  const contractAddress = getContractAddress(chainId) as `0x${string}` | undefined

  // Read player attempts count
  const { data: attemptCount } = useReadContract({
    address: contractAddress,
    abi: TREASURE_HUNT_ABI,
    functionName: 'playerAttempts',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  })

  // Read max unlocked radius
  const { data: maxRadius } = useReadContract({
    address: contractAddress,
    abi: TREASURE_HUNT_ABI,
    functionName: 'getMaxUnlockedRadius',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  })

  return {
    attemptCount: attemptCount as bigint | undefined,
    maxUnlockedRadius: (maxRadius as number | undefined) ?? 0,
  }
}

export function useRadiusCost(radiusTier: RadiusTier, player?: `0x${string}`) {
  const chainId = useChainId()
  const contractAddress = getContractAddress(chainId) as `0x${string}` | undefined

  const { data: cost } = useReadContract({
    address: contractAddress,
    abi: TREASURE_HUNT_ABI,
    functionName: 'getSearchCost',
    args: player ? [player, radiusTier] : undefined,
    query: {
      enabled: !!player,
    },
  })

  return cost as bigint | undefined
}

export function useSearch() {
  const chainId = useChainId()
  const contractAddress = getContractAddress(chainId) as `0x${string}` | undefined
  const { setIsSearching, setLastSearchResult, setShowResultModal } = useGameStore()

  const { writeContract, data: hash, isPending, error } = useWriteContract()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const search = async (
    latitude: number,
    longitude: number,
    radiusTier: RadiusTier,
    cost: bigint
  ) => {
    if (!contractAddress) return

    setIsSearching(true)
    
    const coords = coordsToContract(latitude, longitude)

    try {
      writeContract({
        address: contractAddress,
        abi: TREASURE_HUNT_ABI,
        functionName: 'search',
        args: [coords.latitude, coords.longitude, radiusTier],
        value: cost,
      })
    } catch (err) {
      console.error('Search error:', err)
      setIsSearching(false)
    }
  }

  return {
    search,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  }
}
