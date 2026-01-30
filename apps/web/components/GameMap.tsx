'use client'

import { useCallback, useState, useRef } from 'react'
import Map, { Marker, NavigationControl, type MapRef, type MapMouseEvent } from 'react-map-gl'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore, RADIUS_CONFIG } from '@/lib/store'
import { formatCoordinates } from '@/lib/utils'

import 'mapbox-gl/dist/mapbox-gl.css'

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN
const MAP_STYLE = 'mapbox://styles/mapbox/dark-v11'

const COORD_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

export function GameMap() {
  const mapRef = useRef<MapRef>(null)
  const [viewState, setViewState] = useState({
    longitude: 0,
    latitude: 20,
    zoom: 2,
  })

  const {
    selectedCoordinates,
    setSelectedCoordinates,
    selectedRadiusTier,
    playerAttempts,
  } = useGameStore()

  const handleMapClick = useCallback(
    (event: MapMouseEvent) => {
      const { lng, lat } = event.lngLat
      setSelectedCoordinates({ latitude: lat, longitude: lng })
    },
    [setSelectedCoordinates]
  )

  const getRadiusInPixels = useCallback(() => {
    if (!mapRef.current || !selectedCoordinates) return 0
    const radiusKm = RADIUS_CONFIG[selectedRadiusTier].km
    const map = mapRef.current.getMap()
    const zoom = map.getZoom()
    const metersPerPixel =
      (40075016.686 * Math.cos((selectedCoordinates.latitude * Math.PI) / 180)) /
      Math.pow(2, zoom + 8)
    return (radiusKm * 1000) / metersPerPixel
  }, [selectedCoordinates, selectedRadiusTier])

  if (!MAPBOX_TOKEN) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-midnight">
        <div className="text-center p-8">
          <p className="font-pixel text-gold text-sm mb-4">MAP NOT CONFIGURED</p>
          <p className="text-parchment-light text-sm">
            Add NEXT_PUBLIC_MAPBOX_TOKEN to your .env.local file
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full">
      {/* Map title overlay */}
      <div className="absolute top-4 left-5 z-10">
        <span className="font-pixel text-gold text-[10px]">THE SEVEN SEAS</span>
      </div>

      <Map
        ref={mapRef}
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        onClick={handleMapClick}
        mapStyle={MAP_STYLE}
        mapboxAccessToken={MAPBOX_TOKEN}
        style={{ width: '100%', height: '100%' }}
        cursor="crosshair"
        maxZoom={18}
        minZoom={1}
      >
        <NavigationControl position="top-right" showCompass={false} />

        {/* Selected location marker */}
        <AnimatePresence>
          {selectedCoordinates && (
            <Marker
              longitude={selectedCoordinates.longitude}
              latitude={selectedCoordinates.latitude}
              anchor="center"
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="relative"
              >
                {/* Radius circle */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                    border-2 border-gold rounded-full bg-[#F4D03F15] pointer-events-none"
                  style={{
                    width: `${getRadiusInPixels() * 2}px`,
                    height: `${getRadiusInPixels() * 2}px`,
                  }}
                />
                {/* Pin marker */}
                <div className="w-10 h-10 border-2 border-gold-dark bg-gold/30 flex items-center justify-center">
                  <span className="font-pixel text-gold text-lg">✕</span>
                </div>
              </motion.div>
            </Marker>
          )}
        </AnimatePresence>

        {/* Previous attempts */}
        {playerAttempts.map((attempt, index) => (
          <Marker
            key={attempt.id}
            longitude={attempt.coordinates.longitude}
            latitude={attempt.coordinates.latitude}
            anchor="center"
          >
            <div
              className="w-3 h-3 bg-parchment/50 border border-gold-dark rounded-full"
              title={`Attempt ${index + 1}`}
            />
          </Marker>
        ))}
      </Map>

      {/* Bottom coordinate axis labels */}
      <div className="absolute bottom-2 left-16 right-4 flex justify-around z-10 pointer-events-none">
        {COORD_LABELS.map((label) => (
          <span key={label} className="font-pixel text-parchment-dark text-[8px]">
            {label}
          </span>
        ))}
      </div>

      {/* Zoom controls (custom, bottom-left) */}
      <div className="absolute bottom-8 left-5 flex flex-col gap-1 z-10">
        <button
          onClick={() => setViewState((v) => ({ ...v, zoom: Math.min(v.zoom + 1, 18) }))}
          className="w-9 h-9 flex items-center justify-center bg-shadow-dark border-2 border-gold-dark hover:bg-shadow-dark/80"
        >
          <span className="font-pixel text-gold text-sm">+</span>
        </button>
        <button
          onClick={() => setViewState((v) => ({ ...v, zoom: Math.max(v.zoom - 1, 1) }))}
          className="w-9 h-9 flex items-center justify-center bg-shadow-dark border-2 border-gold-dark hover:bg-shadow-dark/80"
        >
          <span className="font-pixel text-gold text-sm">-</span>
        </button>
      </div>

      {/* Instructions overlay */}
      {!selectedCoordinates && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-shadow-dark/80 border-2 border-parchment px-6 py-4 text-center">
            <p className="text-parchment-light text-sm">Click anywhere to mark your search location</p>
          </div>
        </div>
      )}
    </div>
  )
}
