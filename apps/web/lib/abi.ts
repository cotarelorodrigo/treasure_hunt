// ABI for TreasureHunt contract (packages/contracts/src/TreasureHunt.sol)

export const TREASURE_HUNT_ABI = [
  // ============ Read functions ============
  {
    inputs: [],
    name: 'prizePool',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'currentRound',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'totalAttempts',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'baseCost',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'treasuryBalance',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'treasureCommitment',
    outputs: [{ name: '', type: 'bytes32' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: '', type: 'address' }],
    name: 'playerAttempts',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: '', type: 'address' }],
    name: 'playerAttemptsThisRound',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { name: 'player', type: 'address' },
      { name: 'radiusTier', type: 'uint8' },
    ],
    name: 'getSearchCost',
    outputs: [{ name: 'cost', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'player', type: 'address' }],
    name: 'getMaxUnlockedRadius',
    outputs: [{ name: 'maxTier', type: 'uint8' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'tier', type: 'uint8' }],
    name: 'getRadiusKm',
    outputs: [{ name: 'radius', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: '', type: 'uint256' }],
    name: 'rounds',
    outputs: [
      { name: 'winner', type: 'address' },
      { name: 'prize', type: 'uint256' },
      { name: 'treasureLat', type: 'int256' },
      { name: 'treasureLng', type: 'int256' },
      { name: 'totalAttempts', type: 'uint256' },
      { name: 'startTime', type: 'uint256' },
      { name: 'endTime', type: 'uint256' },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  // ============ Write functions ============
  {
    inputs: [
      { name: 'latitude', type: 'int256' },
      { name: 'longitude', type: 'int256' },
      { name: 'radiusTier', type: 'uint8' },
    ],
    name: 'search',
    outputs: [{ name: 'found', type: 'bool' }],
    stateMutability: 'payable',
    type: 'function',
  },
  // ============ Events ============
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'round', type: 'uint256' },
      { indexed: false, name: 'commitment', type: 'bytes32' },
      { indexed: false, name: 'initialPrize', type: 'uint256' },
    ],
    name: 'RoundStarted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'player', type: 'address' },
      { indexed: true, name: 'round', type: 'uint256' },
      { indexed: false, name: 'latitude', type: 'int256' },
      { indexed: false, name: 'longitude', type: 'int256' },
      { indexed: false, name: 'radiusTier', type: 'uint8' },
      { indexed: false, name: 'cost', type: 'uint256' },
      { indexed: false, name: 'found', type: 'bool' },
    ],
    name: 'SearchAttempt',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'winner', type: 'address' },
      { indexed: true, name: 'round', type: 'uint256' },
      { indexed: false, name: 'prize', type: 'uint256' },
      { indexed: false, name: 'treasureLat', type: 'int256' },
      { indexed: false, name: 'treasureLng', type: 'int256' },
    ],
    name: 'TreasureFound',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'round', type: 'uint256' },
      { indexed: false, name: 'amount', type: 'uint256' },
      { indexed: false, name: 'newTotal', type: 'uint256' },
    ],
    name: 'PrizePoolIncreased',
    type: 'event',
  },
] as const
