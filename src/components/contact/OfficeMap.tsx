import { useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Minus, Plus } from 'lucide-react'
import { office } from '../../data/site.ts'

const TILE = 256
const MIN_ZOOM = 14
const MAX_ZOOM = 18

type Point = { x: number; y: number }

function project(latitude: number, longitude: number, zoom: number): Point {
  const scale = 2 ** zoom
  const latitudeRad = (latitude * Math.PI) / 180
  return {
    x: ((longitude + 180) / 360) * scale,
    y: ((1 - Math.log(Math.tan(latitudeRad) + 1 / Math.cos(latitudeRad)) / Math.PI) / 2) * scale,
  }
}

function unproject(x: number, y: number, zoom: number) {
  const scale = 2 ** zoom
  const longitude = (x / scale) * 360 - 180
  const latitude = (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / scale))) * 180) / Math.PI
  return { latitude, longitude }
}

export function LocationMap({
  latitude,
  longitude,
  label,
  initialZoom = 15,
}: {
  latitude: number
  longitude: number
  label: string
  initialZoom?: number
}) {
  const [zoom, setZoom] = useState(initialZoom)
  const [center, setCenter] = useState({ latitude, longitude })
  const [size, setSize] = useState({ width: 0, height: 380 })
  const drag = useRef<{ x: number; y: number; latitude: number; longitude: number } | null>(null)
  const frame = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const element = frame.current
    if (!element) return
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const { width, height } = size
  const centerPoint = project(center.latitude, center.longitude, zoom)
  const pinPoint = project(latitude, longitude, zoom)
  const scale = 2 ** zoom
  const tiles = []

  const xStart = Math.floor(centerPoint.x - width / 2 / TILE) - 1
  const xEnd = Math.floor(centerPoint.x + width / 2 / TILE) + 1
  const yStart = Math.max(0, Math.floor(centerPoint.y - height / 2 / TILE) - 1)
  const yEnd = Math.min(scale - 1, Math.floor(centerPoint.y + height / 2 / TILE) + 1)

  for (let x = xStart; x <= xEnd; x += 1) {
    const wrappedX = ((x % scale) + scale) % scale
    for (let y = yStart; y <= yEnd; y += 1) {
      tiles.push({
        key: `${zoom}-${wrappedX}-${y}`,
        src: `https://tile.openstreetmap.org/${zoom}/${wrappedX}/${y}.png`,
        left: width / 2 + (x - centerPoint.x) * TILE,
        top: height / 2 + (y - centerPoint.y) * TILE,
      })
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('button')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, y: event.clientY, latitude: center.latitude, longitude: center.longitude }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    const start = project(drag.current.latitude, drag.current.longitude, zoom)
    const next = unproject(
      start.x - (event.clientX - drag.current.x) / TILE,
      start.y - (event.clientY - drag.current.y) / TILE,
      zoom,
    )
    setCenter(next)
  }

  function onPointerUp() {
    drag.current = null
  }

  return (
    <div
      ref={frame}
      className="relative h-[420px] w-full cursor-grab touch-none overflow-hidden rounded-xl bg-beige active:cursor-grabbing"
      role="application"
      aria-label={`Map of ${label}. Drag to move the map.`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {tiles.map((tile) => (
        <img
          key={tile.key}
          src={tile.src}
          alt=""
          draggable={false}
          className="pointer-events-none absolute max-h-none max-w-none select-none"
          style={{ width: TILE, height: TILE, left: tile.left, top: tile.top }}
        />
      ))}
      <span
        className="pointer-events-none absolute z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ivory bg-navy shadow-[0_0_0_2px_#b69b69]"
        style={{
          left: width / 2 + (pinPoint.x - centerPoint.x) * TILE,
          top: height / 2 + (pinPoint.y - centerPoint.y) * TILE,
        }}
      >
        <span className="sr-only">{label}</span>
      </span>
      <div className="absolute top-3 right-3 z-10 flex flex-col overflow-hidden border border-navy/15 bg-ivory">
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center text-navy hover:text-gold-ink disabled:opacity-40"
          aria-label="Zoom in"
          disabled={zoom >= MAX_ZOOM}
          onClick={() => setZoom((value) => Math.min(MAX_ZOOM, value + 1))}
        >
          <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center border-t border-navy/15 text-navy hover:text-gold-ink disabled:opacity-40"
          aria-label="Zoom out"
          disabled={zoom <= MIN_ZOOM}
          onClick={() => setZoom((value) => Math.max(MIN_ZOOM, value - 1))}
        >
          <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <p className="absolute bottom-2 left-2 z-10 bg-ivory/90 px-2 py-1 text-[10px] text-navy/70">
        <a href="https://www.openstreetmap.org/copyright" className="underline decoration-navy/30 underline-offset-2">
          OpenStreetMap
        </a>
      </p>
    </div>
  )
}

export function OfficeMap() {
  return (
    <LocationMap
      latitude={office.latitude}
      longitude={office.longitude}
      label="the office at Galleria (The Hemisphere), Sector 27, Greater Noida"
      initialZoom={16}
    />
  )
}
