# 🏴‍☠️ Treasure Hunt

An on-chain global treasure hunting game built on Base.

## Overview

Treasure Hunt is a blockchain-based game where players compete to find a hidden treasure somewhere on Earth. Each search attempt costs crypto, and failed attempts grow the prize pool. The first player to find the treasure wins it all.

## Project Structure

```
treasure-hunt/
├── apps/
│   └── web/                 # Next.js frontend
├── packages/
│   └── contracts/           # Foundry smart contracts
├── turbo.json               # Monorepo config
└── package.json
```

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+
- [Foundry](https://getfoundry.sh/)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/treasure-hunt.git
cd treasure-hunt

# Install dependencies
pnpm install

# Install Foundry dependencies
cd packages/contracts
forge install OpenZeppelin/openzeppelin-contracts --no-commit
cd ../..
```

### Environment Setup

1. **Frontend** (`apps/web/.env.local`):
```bash
cp apps/web/.env.example apps/web/.env.local
# Edit with your values:
# - NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID (from https://cloud.walletconnect.com)
# - NEXT_PUBLIC_MAPBOX_TOKEN (from https://mapbox.com)
```

2. **Contracts** (`packages/contracts/.env`):
```bash
cp packages/contracts/.env.example packages/contracts/.env
# Edit with your values:
# - PRIVATE_KEY (deployer wallet)
# - TREASURY_ADDRESS
# - BASESCAN_API_KEY
```

### Development

```bash
# Start frontend dev server
pnpm dev

# In another terminal, run contract tests
pnpm contracts:test
```

### Deployment

#### Deploy Smart Contract (Base Sepolia Testnet)

```bash
cd packages/contracts

# Install OpenZeppelin
forge install OpenZeppelin/openzeppelin-contracts --no-commit

# Build
forge build

# Deploy
forge script script/Deploy.s.sol:DeployTreasureHunt \
  --rpc-url https://sepolia.base.org \
  --broadcast \
  --verify

# Save the deployed address and update:
# - apps/web/.env.local (NEXT_PUBLIC_CONTRACT_ADDRESS_BASE_SEPOLIA)
# - apps/web/lib/wagmi.ts (CONTRACT_ADDRESSES)
```

#### Start a New Round

```bash
# Set environment variables
export TREASURE_HUNT_ADDRESS=0x...deployed_address
export INITIAL_PRIZE=100000000000000000  # 0.1 ETH in wei

# Run the start round script
forge script script/Deploy.s.sol:StartRound \
  --rpc-url https://sepolia.base.org \
  --broadcast

# ⚠️ SAVE THE OUTPUT - you'll need the treasure coordinates and salt to reveal later
```

#### Deploy Frontend

```bash
# Build
pnpm build

# Deploy to Vercel
vercel deploy
```

## Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling with pixel art theme
- **wagmi + viem** - Ethereum interactions
- **RainbowKit** - Wallet connection
- **Mapbox GL** - Interactive map
- **Framer Motion** - Animations
- **Zustand** - State management

### Smart Contracts
- **Solidity 0.8.24** - Contract language
- **Foundry** - Development framework
- **OpenZeppelin** - Security utilities

### Blockchain
- **Base** - L2 network (low gas fees)
- **Base Sepolia** - Testnet

## Game Mechanics

### How It Works
1. **Connect Wallet** - Players connect their wallet to play
2. **Select Location** - Click anywhere on the world map
3. **Choose Radius** - Larger radius = higher cost but better odds
4. **Pay & Search** - Transaction sent, result revealed
5. **Win or Grow** - Either win the prize pool or your payment adds to it

### Radius Progression
- New players start with only the smallest radius (10km)
- More attempts unlock larger radii:
  - 1+ attempts → 25km
  - 3+ attempts → 50km  
  - 5+ attempts → 100km
  - 10+ attempts → 250km

### Cost Calculation
```
Cost = BaseCost × RadiusMultiplier × (1 + FatigueBonus)
```
- **RadiusMultiplier**: 1x to 20x depending on tier
- **FatigueBonus**: +5% per attempt in current round

### Prize Distribution
When treasure is found:
- **94%** → Winner
- **5%** → Treasury (funds future rounds)
- **1%** → Creator

## Security

- **Commit-Reveal** - Treasure location is cryptographically committed before round starts
- **ReentrancyGuard** - Protection against reentrancy attacks
- **On-chain Verification** - All rules enforced by smart contract

## Get Testnet ETH

- [Alchemy Base Sepolia Faucet](https://www.alchemy.com/faucets/base-sepolia)
- [Coinbase Base Sepolia Faucet](https://www.coinbase.com/faucets/base-sepolia-faucet)

## License

MIT

---

Built with ⚓ for the high seas of web3
