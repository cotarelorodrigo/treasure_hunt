import { create } from 'zustand'

export interface Coordinates {
  latitude: number
  longitude: number
}

export interface SearchAttempt {
  id: string
  coordinates: Coordinates
  radius: number
  timestamp: number
  found: boolean
  txHash: string
}

export type RadiusTier = 0 | 1 | 2 | 3 | 4

export const RADIUS_CONFIG: Record<RadiusTier, { km: number; label: string }> = {
  0: { km: 10, label: '10 km' },
  1: { km: 25, label: '25 km' },
  2: { km: 50, label: '50 km' },
  3: { km: 100, label: '100 km' },
  4: { km: 250, label: '250 km' },
}

interface GameState {
  // Map state
  selectedCoordinates: Coordinates | null
  selectedRadiusTier: RadiusTier
  
  // Player state
  playerAttempts: SearchAttempt[]
  maxUnlockedRadius: RadiusTier
  
  // UI state
  isSearching: boolean
  showConfirmModal: boolean
  showResultModal: boolean
  lastSearchResult: 'win' | 'lose' | null
  
  // Actions
  setSelectedCoordinates: (coords: Coordinates | null) => void
  setSelectedRadiusTier: (tier: RadiusTier) => void
  setIsSearching: (searching: boolean) => void
  setShowConfirmModal: (show: boolean) => void
  setShowResultModal: (show: boolean) => void
  setLastSearchResult: (result: 'win' | 'lose' | null) => void
  addAttempt: (attempt: SearchAttempt) => void
  setMaxUnlockedRadius: (tier: RadiusTier) => void
  reset: () => void
}

const initialState = {
  selectedCoordinates: null,
  selectedRadiusTier: 0 as RadiusTier,
  playerAttempts: [],
  maxUnlockedRadius: 0 as RadiusTier,
  isSearching: false,
  showConfirmModal: false,
  showResultModal: false,
  lastSearchResult: null,
}

export const useGameStore = create<GameState>((set) => ({
  ...initialState,

  setSelectedCoordinates: (coords) => 
    set({ selectedCoordinates: coords }),

  setSelectedRadiusTier: (tier) => 
    set({ selectedRadiusTier: tier }),

  setIsSearching: (searching) => 
    set({ isSearching: searching }),

  setShowConfirmModal: (show) => 
    set({ showConfirmModal: show }),

  setShowResultModal: (show) => 
    set({ showResultModal: show }),

  setLastSearchResult: (result) => 
    set({ lastSearchResult: result }),

  addAttempt: (attempt) =>
    set((state) => ({
      playerAttempts: [attempt, ...state.playerAttempts],
    })),

  setMaxUnlockedRadius: (tier) => 
    set({ maxUnlockedRadius: tier }),

  reset: () => set(initialState),
}))
