# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

On-chain treasure hunting game on Base blockchain. Monorepo with a Next.js frontend and Foundry smart contracts.

## Commands

```bash
# Install dependencies
pnpm install

# Development
pnpm dev                          # Start all dev servers (Turbo)
pnpm build                       # Production build
pnpm lint                        # Biome lint/format check
pnpm lint -- --fix                # Auto-fix lint issues

# Smart contracts (Foundry)
pnpm contracts:build              # Compile contracts
pnpm contracts:test               # Run all contract tests
cd packages/contracts && forge test --match-test testSearchAttempt -vvv  # Single test

# Frontend tests
cd apps/web && pnpm test          # Run vitest
cd apps/web && npx vitest run src/lib/utils.test.ts  # Single test file

# Deploy contracts to Base Sepolia
pnpm contracts:deploy:testnet
```

## Architecture

**Monorepo:** Turbo + pnpm workspaces

- `apps/web/` — Next.js 14 frontend (React 18, TypeScript)
- `packages/contracts/` — Solidity 0.8.24 smart contracts (Foundry)

**Frontend stack:** wagmi + viem + RainbowKit for Web3, Zustand for state, Mapbox for map rendering, Tailwind CSS with a pixel-art themed palette.

**Key frontend files:**
- `apps/web/src/lib/store.ts` — Zustand store (map selection, player state, UI state)
- `apps/web/src/lib/useContract.ts` — Custom hooks for contract reads/writes
- `apps/web/src/lib/utils.ts` — Coordinate conversion, ETH formatting, Haversine distance
- `apps/web/src/components/GameMap.tsx` — Mapbox map with coordinate selection

**Smart contract (`packages/contracts/src/TreasureHunt.sol`):**
- Commit-reveal pattern for treasure location
- Dynamic pricing: base cost × radius multiplier × (1 + fatigue bonus)
- Progressive radius tier unlocking (1, 3, 5, 10+ attempts)
- Prize split: 94% winner, 5% treasury, 1% creator
- OpenZeppelin ReentrancyGuard

## Code Style

- Biome for formatting/linting: 2-space indent, single quotes, no semicolons
- Foundry formatter for Solidity (configured in `foundry.toml`)
- Node >=20, pnpm 9.10.0

## Environment Variables

Frontend needs: `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID`, `NEXT_PUBLIC_MAPBOX_TOKEN`, `NEXT_PUBLIC_CONTRACT_ADDRESS_BASE_SEPOLIA`. See `apps/web/.env.example`.

Contracts need: `PRIVATE_KEY`, `TREASURY_ADDRESS`, `BASESCAN_API_KEY`. See `packages/contracts/.env.example`.
