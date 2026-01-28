// This file will be auto-generated from Foundry build
// For now, define the expected ABI structure

export const TREASURE_HUNT_ABI = [
  // Read functions
  {
    inputs: [],
    name: 'prizePool',
    outputs: [{ type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'currentRound',
    outputs: [{ type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'totalAttempts',
    outputs: [{ type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ type: 'address' }],
    name: 'playerAttempts',
    outputs: [{ type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ type: 'uint8' }],
    name: 'getRadiusCost',
    outputs: [{ type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ type: 'address' }],
    name: 'getMaxUnlockedRadius',
    outputs: [{ type: 'uint8' }],
    stateMutability: 'view',
    type: 'function',
  },
  // Write functions
  {
    inputs: [
      { name: 'latitude', type: 'int256' },
      { name: 'longitude', type: 'int256' },
      { name: 'radiusTier', type: 'uint8' },
    ],
    name: 'search',
    outputs: [{ type: 'bool' }],
    stateMutability: 'payable',
    type: 'function',
  },
  // Events
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'player', type: 'address' },
      { indexed: false, name: 'latitude', type: 'int256' },
      { indexed: false, name: 'longitude', type: 'int256' },
      { indexed: false, name: 'radius', type: 'uint256' },
      { indexed: false, name: 'found', type: 'bool' },
    ],
    name: 'SearchAttempt',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'winner', type: 'address' },
      { indexed: false, name: 'prize', type: 'uint256' },
      { indexed: false, name: 'round', type: 'uint256' },
    ],
    name: 'TreasureFound',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, name: 'round', type: 'uint256' },
      { indexed: false, name: 'initialPrize', type: 'uint256' },
    ],
    name: 'NewRound',
    type: 'event',
  },
] as const
