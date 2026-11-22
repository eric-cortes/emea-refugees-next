'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { PoiId } from '@/lib/message-keys'
import { useReducedMotion } from 'motion/react'
import { Canvas, useThree } from '@react-three/fiber'
import { useTranslations } from 'next-intl'
import { RxHand, RxReset } from 'react-icons/rx'
import { getCity } from '@/constants/cities'
import {
  Button,
  HoverHint,
  IconButton,
  Pill,
  PILL_CLASS,
  PILL_INTERACTIVE_CLASS,
  Tooltip,
} from '@/components/UI'
import { getRegion } from '@/constants/regions'
import { buildTerrainGeometry, type TerrainGeometryData } from './build-terrain-geometry'
import { cn } from '@/lib/cn'
import { loadHeightmap, type HeightmapData } from './load-heightmap'
import { regionScale } from './region-scale'
import { bandRange, hasSeasonData, type Season } from './season-temperatures'
import TerrainCompass from './TerrainCompass'
import TerrainLegend from './TerrainLegend'
import TerrainLegendBox from './TerrainLegendBox'
import TerrainScaleBar from './TerrainScaleBar'
import TerrainSeasonSwitch from './TerrainSeasonSwitch'
import TerrainTemperatureLegend from './TerrainTemperatureLegend'
import TerrainScene, { type ViewState } from './TerrainScene'
import TerrainStatus, { type TerrainStatusState } from './TerrainStatus'

interface Props {
  regionId: string
  zoom?: boolean
  onPoiSelect?: (id: PoiId, trigger: HTMLButtonElement) => void
}

interface Loaded {
  heightmap: HeightmapData
  terrain: TerrainGeometryData
}

function supportsWebGL(): boolean {
  try {
    // Approved exception: a WebGL capability probe needs a canvas; React has no equivalent API.
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2'))
  } catch {
    return false
  }
}

function WebGLContextListener({ onLost }: { onLost: () => void }) {
  const canvas = useThree(state => state.gl.domElement)
  useEffect(() => {
    const lost = (event: Event) => {
      event.preventDefault()
      onLost()
    }
    // Approved exception: WebGL canvas events have no React API; listener is cleaned up on unmount.
    canvas.addEventListener('webglcontextlost', lost)
    return () => canvas.removeEventListener('webglcontextlost', lost)
  }, [canvas, onLost])
  return null
}

export default function TerrainCanvas({ regionId, zoom = true, onPoiSelect }: Props) {
  const reducedMotion = useReducedMotion() ?? false
  const reducedMotionRef = useRef(reducedMotion)
  useEffect(() => {
    reducedMotionRef.current = reducedMotion
  }, [reducedMotion])
  const t = useTranslations('mapTest')
  const tc = useTranslations('cities.names')
  const tn = useTranslations('mapTest.countries')
  const tm = useTranslations('map')
  const region = getRegion(regionId)
  const city = region ? getCity(region.marker) : undefined

  const [state, setState] = useState<TerrainStatusState | 'ready'>('loading')
  const onContextLost = useCallback(() => setState('lost'), [])
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [progress, setProgress] = useState(10)
  const [attempt, setAttempt] = useState(0)
  const [resetSignal, setResetSignal] = useState(0)
  const [view, setView] = useState<ViewState>({ azimuth: 0, kmPerPixel: 0 })
  const [rotating, setRotating] = useState(false)
  const [season, setSeason] = useState<Season | null>(null)
  const [legendAnimates, setLegendAnimates] = useState(false)
  const labelRef = useRef<HTMLSpanElement>(null)
  const poiRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (!region) return
    let cancelled = false

    const run = async () => {
      if (!supportsWebGL()) {
        setState('unsupported')
        return
      }
      try {
        setProgress(10)
        const heightmap = await loadHeightmap(region, fraction => {
          if (!cancelled) setProgress(Math.round(10 + fraction * 60))
        })
        if (cancelled) return
        setProgress(85)
        await new Promise(requestAnimationFrame)
        if (cancelled) return
        const terrain = buildTerrainGeometry(heightmap, region, region.exaggeration)
        setProgress(100)
        if (!reducedMotionRef.current) {
          await new Promise(resolve => setTimeout(resolve, 500))
          if (cancelled) return
        }
        setLoaded({ heightmap, terrain })
        setState('ready')
      } catch {
        if (!cancelled) setState('error')
      }
    }
    void run()

    return () => {
      cancelled = true
    }
  }, [region, attempt])

  useEffect(() => {
    const geometry = loaded?.terrain.geometry
    return () => geometry?.dispose()
  }, [loaded])

  const bands =
    loaded && season && hasSeasonData(regionId) ? bandRange(loaded.terrain, regionId, season) : null

  const retry = useCallback(() => {
    setLoaded(null)
    setState('loading')
    setProgress(10)
    setAttempt(value => value + 1)
  }, [])

  if (!region || !city || city.lat === undefined || city.lng === undefined) {
    return <TerrainStatus state="error" />
  }

  const country = tn(region.id)
  const scale = regionScale(region)
  const pois = region.pois ?? []
  const ready = state === 'ready' && loaded !== null
  const seasonal = hasSeasonData(region.id)

  return (
    <>
      {ready ? (
        <Canvas
          key={attempt}
          role="img"
          aria-label={t('canvasLabel', { country })}
          frameloop="demand"
          dpr={[1, 2]}
          camera={{ position: [0, 1000, 1000], fov: 35, near: 10 * scale, far: 8000 * scale }}
        >
          <WebGLContextListener onLost={onContextLost} />
          <TerrainScene
            terrain={loaded.terrain}
            heightmap={loaded.heightmap}
            region={region}
            exaggeration={region.exaggeration}
            resetSignal={resetSignal}
            zoom={zoom}
            season={seasonal ? season : null}
            onViewChange={setView}
            onRotateChange={setRotating}
            labelRef={labelRef}
            pois={pois}
            poiRefs={poiRefs}
            marker={{ lat: city.lat, lng: city.lng }}
          />
        </Canvas>
      ) : (
        <TerrainStatus
          state={state === 'ready' ? 'loading' : state}
          progress={progress}
          onRetry={retry}
        />
      )}

      {ready && (
        <>
          <span
            ref={labelRef}
            className={cn(PILL_CLASS, 'pointer-events-none invisible absolute left-0 top-0 z-10')}
          >
            <Pill name={tc(city.slug)} tone="brand" />
          </span>
          {pois.map((poi, index) => (
            <Button
              key={poi.id}
              type="button"
              ref={node => {
                poiRefs.current[index] = node
              }}
              aria-label={tm('dot.openCity', { city: tc(poi.id) })}
              onClick={event => onPoiSelect?.(poi.id, event.currentTarget)}
              className={cn(
                PILL_CLASS,
                PILL_INTERACTIVE_CLASS,
                'invisible absolute left-0 top-0 z-10'
              )}
            >
              <Pill name={tc(poi.id)} tone="stop" />
            </Button>
          ))}
          <div className="pointer-events-none absolute left-0 top-16 z-20 flex flex-col items-start gap-2 p-4 terrain:top-0">
            {seasonal && (
              <TerrainSeasonSwitch
                season={season}
                onChange={next => {
                  setLegendAnimates(true)
                  setSeason(next)
                }}
              />
            )}
            <TerrainLegendBox>
              {seasonal && season && bands ? (
                <TerrainTemperatureLegend
                  season={season}
                  first={bands.first}
                  last={bands.last}
                  animateIn={legendAnimates}
                />
              ) : (
                <TerrainLegend animateIn={legendAnimates} />
              )}
            </TerrainLegendBox>
          </div>
          <div className="pointer-events-none absolute left-0 top-0 z-20 terrain:left-auto terrain:right-0 flex items-center gap-2 p-4">
            <TerrainScaleBar kmPerPixel={view.kmPerPixel} />
            <TerrainCompass azimuth={view.azimuth} />
            <div
              role="img"
              aria-label={t('rotateHint')}
              className={cn(
                'group pointer-events-auto relative flex h-12 w-12 items-center justify-center rounded-full bg-black/70 text-white/80 motion-safe:transition-opacity motion-safe:duration-300',
                rotating ? 'opacity-50' : 'opacity-100'
              )}
            >
              <RxHand aria-hidden />
              <HoverHint label={t('rotateHint')} />
            </div>
            <Tooltip label={t('reset')}>
              <IconButton
                variant="solid"
                size="lg"
                onClick={() => setResetSignal(value => value + 1)}
                aria-label={t('reset')}
                className="pointer-events-auto relative"
              >
                <RxReset aria-hidden />
              </IconButton>
            </Tooltip>
          </div>
        </>
      )}
    </>
  )
}
