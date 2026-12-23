import { useEffect, useRef, useState } from 'react'
import { Box, Map as MapIcon, LocateFixed, ExternalLink, LoaderCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'

import { locationConfig, navigationApps } from '../../location.config'

import styles from '../../location.module.css'

type MapStatus = 'loading' | 'ready' | 'error'

export default function InteractiveMap() {
  const { t } = useTranslation()

  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)

  const [status, setStatus] = useState<MapStatus>('loading')

  const [is3D, setIs3D] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    const coordinates = locationConfig.coordinates

    if (!container || !coordinates) {
      setStatus('error')
      return
    }

    let map: maplibregl.Map | undefined
    let marker: maplibregl.Marker | undefined
    let loaded = false

    const timeout = window.setTimeout(() => {
      if (!loaded) {
        setStatus('error')
      }
    }, 15000)

    try {
      map = new maplibregl.Map({
        container,
        style: locationConfig.map.style,

        center: coordinates,
        zoom: locationConfig.map.zoom,
        pitch: locationConfig.map.pitch,
        bearing: locationConfig.map.bearing,

        maxZoom: locationConfig.map.maxZoom,
        maxPitch: 75,

        renderWorldCopies: false,
        scrollZoom: false,
        cooperativeGestures: true,
      })

      mapRef.current = map

      map.addControl(
        new maplibregl.NavigationControl({
          visualizePitch: true,
        }),
        'top-right',
      )

      map.addControl(new maplibregl.FullscreenControl(), 'top-right')

      map.on('load', () => {
        if (!map) return

        map.addSource('property-terrain', {
          type: 'raster-dem',
          url: locationConfig.map.terrainUrl,
        })

        map.setTerrain({
          source: 'property-terrain',
          exaggeration: locationConfig.map.exaggeration,
        })

        const markerElement = document.createElement('div')

        markerElement.className = styles.mapMarker

        const markerDot = document.createElement('span')

        markerDot.className = styles.markerDot

        const markerLabel = document.createElement('span')

        markerLabel.className = styles.markerLabel
        markerLabel.textContent = locationConfig.name

        markerElement.append(markerDot, markerLabel)

        marker = new maplibregl.Marker({
          element: markerElement,
          anchor: 'bottom',
        })
          .setLngLat(coordinates)
          .addTo(map)

        loaded = true

        window.clearTimeout(timeout)

        setStatus('ready')
      })

      map.on('error', (event) => {
        console.warn('MapLibre:', event.error)
      })
    } catch (error) {
      console.error('Map initialization failed:', error)
      setStatus('error')
    }

    return () => {
      window.clearTimeout(timeout)

      marker?.remove()
      map?.remove()

      mapRef.current = null
    }
  }, [])

  function toggleDimension() {
    const map = mapRef.current

    if (!map || status !== 'ready') return

    const nextMode = !is3D

    map.setTerrain(
      nextMode
        ? {
            source: 'property-terrain',
            exaggeration: locationConfig.map.exaggeration,
          }
        : null,
    )

    map.easeTo({
      pitch: nextMode ? locationConfig.map.pitch : 0,

      bearing: nextMode ? locationConfig.map.bearing : 0,

      duration: 800,
    })

    setIs3D(nextMode)
  }

  function recenterMap() {
    const map = mapRef.current
    const coordinates = locationConfig.coordinates

    if (!map || !coordinates) return

    map.flyTo({
      center: coordinates,
      zoom: locationConfig.map.zoom,

      pitch: is3D ? locationConfig.map.pitch : 0,

      bearing: is3D ? locationConfig.map.bearing : 0,

      duration: 1200,
    })
  }

  return (
    <section className={styles.mapCard} aria-label={t('location.map.title')}>
      <div className={styles.mapWrapper}>
        <div ref={containerRef} className={styles.mapContainer} />

        {status === 'loading' && (
          <div className={styles.mapOverlay} role="status">
            <LoaderCircle className={styles.spinner} size={28} aria-hidden="true" />

            <span>{t('location.map.loading')}</span>
          </div>
        )}

        {status === 'error' && (
          <div className={styles.mapOverlay}>
            <MapIcon size={36} aria-hidden="true" />

            <p>{t('location.map.unavailable')}</p>

            <a href={navigationApps[0].url} target="_blank" rel="noopener noreferrer">
              {t('location.map.openExternal')}

              <ExternalLink size={16} />
            </a>
          </div>
        )}

        {status === 'ready' && (
          <div className={styles.mapActions}>
            <button
              type="button"
              onClick={toggleDimension}
              className={styles.mapButton}
              aria-label={t('location.map.toggleDimension')}
              aria-pressed={is3D}
            >
              {is3D ? <Box size={18} /> : <MapIcon size={18} />}

              {is3D ? '3D' : '2D'}
            </button>

            <button
              type="button"
              onClick={recenterMap}
              className={styles.mapButton}
              aria-label={t('location.map.recenter')}
            >
              <LocateFixed size={20} />
            </button>
          </div>
        )}
      </div>

      <div className={styles.mapCaption}>
        <MapIcon size={16} aria-hidden="true" />

        <span>{t('location.map.instructions')}</span>
      </div>
    </section>
  )
}
