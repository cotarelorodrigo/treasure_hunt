import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merge Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format ETH value for display
export function formatEth(value: bigint, decimals: number = 4): string {
  const eth = Number(value) / 1e18
  return eth.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

// Format coordinates for display
export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S'
  const lngDir = lng >= 0 ? 'E' : 'W'
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`
}

// Convert coordinates to contract format (scaled integers)
export function coordsToContract(lat: number, lng: number): { latitude: bigint; longitude: bigint } {
  // Scale by 1e6 for precision
  return {
    latitude: BigInt(Math.round(lat * 1e6)),
    longitude: BigInt(Math.round(lng * 1e6)),
  }
}

// Convert contract coordinates back to decimals
export function contractToCoords(latitude: bigint, longitude: bigint): { lat: number; lng: number } {
  return {
    lat: Number(latitude) / 1e6,
    lng: Number(longitude) / 1e6,
  }
}

// Truncate address for display
export function truncateAddress(address: string, chars: number = 4): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`
}

// Format large numbers with K, M, B suffixes
export function formatCompactNumber(num: number): string {
  if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`
  if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`
  if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`
  return num.toFixed(2)
}

// Calculate Haversine distance between two points (km)
export function haversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180)
}

// Generate random color for markers
export function generateMarkerColor(index: number): string {
  const colors = ['#C0392B', '#8E44AD', '#2980B9', '#1E8449', '#D35400']
  return colors[index % colors.length]
}
