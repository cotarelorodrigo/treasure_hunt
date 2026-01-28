'use client'

import { useCallback, useState, useRef, useEffect } from 'react'
import Map, { Marker, NavigationControl, type MapRef, type MapMouseEvent } from 'react-map-gl'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore, RADIUS_CONFIG } from '@/lib/store'
import { formatCoordinates } from '@/lib/utils'

import 'mapbox-gl/dist/mapbox-gl.css'

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

// Custom map style for pirate/treasure theme (you can customize this)
const MAP_STYLE = 'mapbox://styles/mapbox/dark-v11'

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

  // Calculate radius in pixels for the visual indicator
  const getRadiusInPixels = useCallback(() => {
    if (!mapRef.current || !selectedCoordinates) return 0
    const radiusKm = RADIUS_CONFIG[selectedRadiusTier].km
    const map = mapRef.current.getMap()
    const zoom = map.getZoom()
    // Approximate conversion (simplified)
    const metersPerPixel = (40075016.686 * Math.cos((selectedCoordinates.latitude * Math.PI) / 180)) / Math.pow(2, zoom + 8)
    return (radiusKm * 1000) / metersPerPixel
  }, [selectedCoordinates, selectedRadiusTier])

  if (!MAPBOX_TOKEN) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-ocean-dark border-4 border-pirate-black">
        <div className="text-center p-8">
          <p className="font-pixel text-gold text-sm mb-4">⚠️ MAP NOT CONFIGURED</p>
          <p className="text-parchment-light text-sm">
            Add NEXT_PUBLIC_MAPBOX_TOKEN to your .env.local file
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full">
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
        <NavigationControl position="top-right" />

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
                {/* X marks the spot */}
                <div className="font-pixel text-4xl text-pirate-red text-pixel-shadow animate-pulse">
                  ✕
                </div>
                
                {/* Radius indicator */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                    border-2 border-dashed border-gold rounded-full opacity-50
                    animate-pulse pointer-events-none"
                  style={{
                    width: `${getRadiusInPixels() * 2}px`,
                    height: `${getRadiusInPixels() * 2}px`,
                  }}
                />
              </motion.div>
            </Marker>
          )}
        </AnimatePresence>

        {/* Previous attempts markers */}
        {playerAttempts.map((attempt, index) => (
          <Marker
            key={attempt.id}
            longitude={attempt.coordinates.longitude}
            latitude={attempt.coordinates.latitude}
            anchor="center"
          >
            <div
              className="w-3 h-3 bg-parchment/50 border border-pirate-black rounded-full"
              title={`Attempt ${index + 1}`}
            />
          </Marker>
        ))}
      </Map>

      {/* Coordinates display */}
      {selectedCoordinates && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 bg-ocean-dark/90 border-2 border-gold px-3 py-2"
        >
          <p className="font-pixel text-gold text-xs">
            {formatCoordinates(selectedCoordinates.latitude, selectedCoordinates.longitude)}
          </p>
        </motion.div>
      )}

      {/* Instructions overlay */}
      {!selectedCoordinates && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-ocean-dark/80 border-2 border-parchment px-6 py-4 text-center">
            <p className="font-pixel text-gold text-sm mb-2">🗺️</p>
            <p className="text-parchment-light text-sm">Click anywhere to mark your search location</p>
          </div>
        </div>
      )}
    </div>
  )
}
