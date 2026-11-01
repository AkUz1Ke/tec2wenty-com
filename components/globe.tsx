'use client'

import { useEffect, useRef } from 'react'
import { geoEquirectangular, geoInterpolate, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import landTopology from 'world-atlas/land-110m.json'

type Tier = 'focus' | 'major' | 'regional'
type City = { name: string; lat: number; lon: number; tier: Tier }

const CITIES: City[] = [
  { name: 'Blantyre', lat: -15.79, lon: 35.01, tier: 'focus' },

  { name: 'New York', lat: 40.71, lon: -74.01, tier: 'major' },
  { name: 'London', lat: 51.51, lon: -0.13, tier: 'major' },
  { name: 'Zurich', lat: 47.38, lon: 8.54, tier: 'major' },
  { name: 'Dubai', lat: 25.2, lon: 55.27, tier: 'major' },
  { name: 'Mumbai', lat: 19.08, lon: 72.88, tier: 'major' },
  { name: 'Singapore', lat: 1.35, lon: 103.82, tier: 'major' },
  { name: 'Hong Kong', lat: 22.32, lon: 114.17, tier: 'major' },
  { name: 'Tokyo', lat: 35.68, lon: 139.69, tier: 'major' },
  { name: 'Sydney', lat: -33.87, lon: 151.21, tier: 'major' },
  { name: 'São Paulo', lat: -23.55, lon: -46.63, tier: 'major' },
  { name: 'Johannesburg', lat: -26.2, lon: 28.05, tier: 'major' },
  { name: 'Lagos', lat: 6.52, lon: 3.38, tier: 'major' },
  { name: 'Nairobi', lat: -1.29, lon: 36.82, tier: 'major' },
  { name: 'Cairo', lat: 30.04, lon: 31.24, tier: 'major' },

  { name: 'Casablanca', lat: 33.57, lon: -7.59, tier: 'regional' },
  { name: 'Dakar', lat: 14.72, lon: -17.47, tier: 'regional' },
  { name: 'Abidjan', lat: 5.36, lon: -4.01, tier: 'regional' },
  { name: 'Accra', lat: 5.6, lon: -0.19, tier: 'regional' },
  { name: 'Kinshasa', lat: -4.44, lon: 15.27, tier: 'regional' },
  { name: 'Luanda', lat: -8.84, lon: 13.23, tier: 'regional' },
  { name: 'Addis Ababa', lat: 8.98, lon: 38.76, tier: 'regional' },
  { name: 'Kigali', lat: -1.95, lon: 30.06, tier: 'regional' },
  { name: 'Dar es Salaam', lat: -6.79, lon: 39.21, tier: 'regional' },
  { name: 'Lusaka', lat: -15.39, lon: 28.32, tier: 'regional' },
  { name: 'Lilongwe', lat: -13.96, lon: 33.79, tier: 'regional' },
  { name: 'Harare', lat: -17.83, lon: 31.05, tier: 'regional' },
  { name: 'Maputo', lat: -25.97, lon: 32.57, tier: 'regional' },
  { name: 'Gaborone', lat: -24.63, lon: 25.92, tier: 'regional' },
  { name: 'Windhoek', lat: -22.56, lon: 17.08, tier: 'regional' },
  { name: 'Cape Town', lat: -33.92, lon: 18.42, tier: 'regional' },
  { name: 'Port Louis', lat: -20.16, lon: 57.5, tier: 'regional' },

  { name: 'Toronto', lat: 43.65, lon: -79.38, tier: 'regional' },
  { name: 'San Francisco', lat: 37.77, lon: -122.42, tier: 'regional' },
  { name: 'Mexico City', lat: 19.43, lon: -99.13, tier: 'regional' },
  { name: 'Paris', lat: 48.86, lon: 2.35, tier: 'regional' },
  { name: 'Frankfurt', lat: 50.11, lon: 8.68, tier: 'regional' },
  { name: 'Istanbul', lat: 41.01, lon: 28.98, tier: 'regional' },
  { name: 'Riyadh', lat: 24.71, lon: 46.68, tier: 'regional' },
  { name: 'Shanghai', lat: 31.23, lon: 121.47, tier: 'regional' },
  { name: 'Seoul', lat: 37.57, lon: 126.98, tier: 'regional' },
  { name: 'Jakarta', lat: -6.21, lon: 106.85, tier: 'regional' },
]

const ROUTES: [string, string][] = [
  ['Blantyre', 'Johannesburg'],
  ['Blantyre', 'Nairobi'],
  ['Blantyre', 'Lilongwe'],
  ['Blantyre', 'Lusaka'],
  ['Blantyre', 'Harare'],
  ['Blantyre', 'Maputo'],
  ['Blantyre', 'Dar es Salaam'],
  ['Blantyre', 'Port Louis'],
  ['Blantyre', 'Dubai'],
  ['Blantyre', 'London'],
  ['Blantyre', 'Mumbai'],
  ['Blantyre', 'Lagos'],

  ['New York', 'London'],
  ['London', 'Zurich'],
  ['Zurich', 'Dubai'],
  ['London', 'Dubai'],
  ['Dubai', 'Mumbai'],
  ['Mumbai', 'Singapore'],
  ['Singapore', 'Hong Kong'],
  ['Hong Kong', 'Tokyo'],
  ['Singapore', 'Sydney'],
  ['Tokyo', 'Sydney'],
  ['New York', 'São Paulo'],
  ['São Paulo', 'Johannesburg'],
  ['Johannesburg', 'Dubai'],
  ['London', 'Johannesburg'],

  ['London', 'Lagos'],
  ['Lagos', 'Accra'],
  ['Accra', 'Abidjan'],
  ['Abidjan', 'Dakar'],
  ['Dakar', 'Casablanca'],
  ['Casablanca', 'Paris'],
  ['Lagos', 'Kinshasa'],
  ['Kinshasa', 'Luanda'],
  ['Luanda', 'Windhoek'],
  ['Windhoek', 'Cape Town'],
  ['Cape Town', 'Johannesburg'],
  ['Johannesburg', 'Gaborone'],
  ['Lagos', 'Nairobi'],
  ['Nairobi', 'Kigali'],
  ['Nairobi', 'Addis Ababa'],
  ['Addis Ababa', 'Cairo'],
  ['Cairo', 'Riyadh'],
  ['Cairo', 'London'],
  ['Nairobi', 'Dubai'],
  ['Nairobi', 'Mumbai'],
  ['Lagos', 'New York'],

  ['New York', 'Toronto'],
  ['New York', 'San Francisco'],
  ['New York', 'Mexico City'],
  ['San Francisco', 'Tokyo'],
  ['London', 'Frankfurt'],
  ['Frankfurt', 'Istanbul'],
  ['Istanbul', 'Dubai'],
  ['Riyadh', 'Dubai'],
  ['Hong Kong', 'Shanghai'],
  ['Shanghai', 'Seoul'],
  ['Singapore', 'Jakarta'],
]

const GOLD = '217, 178, 76'
const GOLD_RGB = [217, 178, 76] as const
const ELECTRIC_RGB = [14, 0, 251] as const
const COLOR_CYCLE_MS = 6000
const WHITE = '255, 255, 255'

function cycleColor(phase: number): string {
  const mix = (1 - Math.cos(phase * Math.PI * 2)) / 2
  const channel = (i: number) => Math.round(GOLD_RGB[i] + (ELECTRIC_RGB[i] - GOLD_RGB[i]) * mix)
  return `${channel(0)}, ${channel(1)}, ${channel(2)}`
}
const DOT_STEP_DEG = 1.25
const ARC_SEGMENTS = 72
const ARC_PERIOD_MS = 9000
const GOLDEN_FRACTION = 0.6180339887
const DEG = Math.PI / 180

function toVector(lon: number, lat: number): [number, number, number] {
  const la = lat * DEG
  const lo = lon * DEG
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]
}

function buildLandDots(): Float32Array {
  const width = 1440
  const height = 720
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return new Float32Array()

  const topology = landTopology as unknown as Parameters<typeof feature>[0]
  const land = feature(topology, topology.objects.land) as unknown as GeoJSON.FeatureCollection
  const projection = geoEquirectangular()
    .scale(width / (2 * Math.PI))
    .translate([width / 2, height / 2])
  ctx.fillStyle = '#000'
  ctx.beginPath()
  geoPath(projection, ctx)(land)
  ctx.fill()
  const pixels = ctx.getImageData(0, 0, width, height).data

  const dots: number[] = []
  for (let lat = -56; lat <= 82; lat += DOT_STEP_DEG) {
    const ring = Math.max(1, Math.round((360 * Math.cos(lat * DEG)) / DOT_STEP_DEG))
    for (let i = 0; i < ring; i++) {
      const lon = -180 + (i * 360) / ring
      const px = Math.floor(((lon + 180) / 360) * width) % width
      const py = Math.floor(((90 - lat) / 180) * height)
      if (pixels[(py * width + px) * 4 + 3] > 128) {
        dots.push(...toVector(lon, lat))
      }
    }
  }
  return new Float32Array(dots)
}

function buildArcs() {
  const byName = new Map(CITIES.map((c) => [c.name, c]))
  return ROUTES.map(([from, to]) => {
    const a = byName.get(from)!
    const b = byName.get(to)!
    const interpolate = geoInterpolate([a.lon, a.lat], [b.lon, b.lat])
    const [ax, ay, az] = toVector(a.lon, a.lat)
    const [bx, by, bz] = toVector(b.lon, b.lat)
    const angle = Math.acos(Math.min(1, ax * bx + ay * by + az * bz))
    const lift = 0.03 + 0.16 * (angle / Math.PI)
    const points = new Float32Array((ARC_SEGMENTS + 1) * 3)
    for (let i = 0; i <= ARC_SEGMENTS; i++) {
      const t = i / ARC_SEGMENTS
      const [lon, lat] = interpolate(t)
      const [x, y, z] = toVector(lon, lat)
      const h = 1 + lift * Math.sin(Math.PI * t)
      points[i * 3] = x * h
      points[i * 3 + 1] = y * h
      points[i * 3 + 2] = z * h
    }
    const touchesFocus = a.tier === 'focus' || b.tier === 'focus'
    const majorOnly = a.tier !== 'regional' && b.tier !== 'regional'
    const baseAlpha = touchesFocus ? 0.24 : majorOnly ? 0.14 : 0.08
    return { points, toIndex: CITIES.indexOf(b), touchesFocus, baseAlpha }
  })
}

export function Globe({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const fontFamily = getComputedStyle(canvas).fontFamily || 'sans-serif'
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dots = buildLandDots()
    const arcs = buildArcs()
    const cityVectors = CITIES.map((c) => toVector(c.lon, c.lat))
    const tierRank: Record<Tier, number> = { focus: 0, major: 1, regional: 2 }
    const cityDrawOrder = CITIES.map((_, i) => i).sort(
      (a, b) => tierRank[CITIES[a].tier] - tierRank[CITIES[b].tier],
    )

    const state = {
      lon0: 30,
      tilt: 18,
      velocityLon: 0,
      velocityTilt: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
      width: 0,
      height: 0,
      dpr: 1,
      visible: true,
    }

    const resize = () => {
      const rect = container.getBoundingClientRect()
      state.dpr = Math.min(window.devicePixelRatio || 1, 2)
      state.width = rect.width
      state.height = rect.height
      canvas.width = Math.round(rect.width * state.dpr)
      canvas.height = Math.round(rect.height * state.dpr)
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting
    })
    intersectionObserver.observe(container)

    const onPointerDown = (e: PointerEvent) => {
      state.dragging = true
      state.lastX = e.clientX
      state.lastY = e.clientY
      state.velocityLon = 0
      state.velocityTilt = 0
      canvas.setPointerCapture(e.pointerId)
      canvas.style.cursor = 'grabbing'
    }
    const onPointerMove = (e: PointerEvent) => {
      if (!state.dragging) return
      const sensitivity = 180 / Math.max(state.width, 1) / 1.1
      const dLon = -(e.clientX - state.lastX) * sensitivity
      const dTilt = (e.clientY - state.lastY) * sensitivity
      state.lon0 += dLon
      state.tilt = Math.max(-60, Math.min(60, state.tilt + dTilt))
      state.velocityLon = dLon
      state.velocityTilt = dTilt
      state.lastX = e.clientX
      state.lastY = e.clientY
    }
    const onPointerUp = (e: PointerEvent) => {
      state.dragging = false
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
      canvas.style.cursor = 'grab'
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const step = 6
      if (e.key === 'ArrowLeft') state.lon0 -= step
      else if (e.key === 'ArrowRight') state.lon0 += step
      else if (e.key === 'ArrowUp') state.tilt = Math.min(60, state.tilt + step)
      else if (e.key === 'ArrowDown') state.tilt = Math.max(-60, state.tilt - step)
      else return
      e.preventDefault()
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)
    canvas.addEventListener('keydown', onKeyDown)

    let frame = 0
    let last = performance.now()
    const start = last

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      const dt = Math.min(now - last, 64)
      last = now
      if (!state.visible) return

      if (!state.dragging) {
        state.lon0 += state.velocityLon
        state.tilt = Math.max(-60, Math.min(60, state.tilt + state.velocityTilt))
        state.velocityLon *= 0.94
        state.velocityTilt *= 0.94
        if (!reducedMotion) state.lon0 += dt * 0.004
      }

      const { width, height, dpr } = state
      const size = Math.min(width, height)
      const R = size * 0.4
      const cx = width / 2
      const cy = height / 2
      const lonRad = state.lon0 * DEG
      const cosL = Math.cos(lonRad)
      const sinL = Math.sin(lonRad)
      const tiltRad = state.tilt * DEG
      const cosT = Math.cos(tiltRad)
      const sinT = Math.sin(tiltRad)

      const project = (x: number, y: number, z: number) => {
        const rx = x * cosL - z * sinL
        const rz = x * sinL + z * cosL
        const ry = y * cosT - rz * sinT
        const rz2 = y * sinT + rz * cosT
        return [cx + R * rx, cy - R * ry, rz2, rx, ry] as const
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      ctx.strokeStyle = `rgba(${WHITE}, 0.08)`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.stroke()

      const dotSize = Math.max(1, size / 420)
      ctx.fillStyle = `rgb(${WHITE})`
      for (let i = 0; i < dots.length; i += 3) {
        const [sx, sy, depth] = project(dots[i], dots[i + 1], dots[i + 2])
        if (depth <= 0) continue
        ctx.globalAlpha = 0.08 + depth * 0.42
        ctx.fillRect(sx - dotSize / 2, sy - dotSize / 2, dotSize, dotSize)
      }
      ctx.globalAlpha = 1

      const elapsed = now - start
      const arrivals = new Array(CITIES.length).fill(0)

      ctx.lineCap = 'round'
      arcs.forEach((arc, index) => {
        const projected: { x: number; y: number; on: boolean }[] = []
        for (let i = 0; i <= ARC_SEGMENTS; i++) {
          const [sx, sy, depth, rx, ry] = project(
            arc.points[i * 3],
            arc.points[i * 3 + 1],
            arc.points[i * 3 + 2],
          )
          projected.push({ x: sx, y: sy, on: depth > 0 || (depth > -0.2 && rx * rx + ry * ry > 1) })
        }

        const arcColor = reducedMotion
          ? GOLD
          : cycleColor(((elapsed + index * 140) % COLOR_CYCLE_MS) / COLOR_CYCLE_MS)

        const strokeRange = (from: number, to: number, alpha: number, width: number) => {
          ctx.strokeStyle = `rgba(${arcColor}, ${alpha})`
          ctx.lineWidth = width
          ctx.beginPath()
          let drawing = false
          for (let i = from; i <= to; i++) {
            const p = projected[i]
            if (!p.on) {
              drawing = false
              continue
            }
            if (drawing) ctx.lineTo(p.x, p.y)
            else ctx.moveTo(p.x, p.y)
            drawing = true
          }
          ctx.stroke()
        }

        strokeRange(0, ARC_SEGMENTS, arc.baseAlpha, 1)

        if (reducedMotion) {
          strokeRange(0, ARC_SEGMENTS, arc.touchesFocus ? 0.6 : 0.4, 1.1)
          return
        }

        const offset = ((index * GOLDEN_FRACTION) % 1) * ARC_PERIOD_MS
        const phase = ((elapsed + offset) % ARC_PERIOD_MS) / ARC_PERIOD_MS
        const head = Math.min(1, phase / 0.35)
        const tail = Math.max(0, Math.min(1, (phase - 0.12) / 0.35))
        const headIndex = Math.round(head * ARC_SEGMENTS)
        const tailIndex = Math.round(tail * ARC_SEGMENTS)
        if (headIndex > tailIndex) {
          strokeRange(tailIndex, headIndex, arc.touchesFocus ? 1 : 0.85, arc.touchesFocus ? 1.6 : 1.2)
        }

        if (head < 1) {
          const p = projected[headIndex]
          if (p.on) {
            ctx.fillStyle = `rgb(${arcColor})`
            ctx.beginPath()
            ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2)
            ctx.fill()
          }
        } else {
          const sinceArrival = (phase - 0.35) / 0.25
          if (sinceArrival < 1) arrivals[arc.toIndex] = Math.max(arrivals[arc.toIndex], 1 - sinceArrival)
        }
      })

      const labelSize = Math.max(9, Math.min(11, size / 60))
      const regionalLabelSize = labelSize - 1.5
      ctx.textBaseline = 'middle'
      const placedLabels: { x0: number; y0: number; x1: number; y1: number }[] = []
      const focusPulse = reducedMotion ? 0 : (elapsed % 2400) / 2400

      cityDrawOrder.forEach((i) => {
        const city = CITIES[i]
        const [sx, sy, depth] = project(...cityVectors[i])
        if (depth <= 0.02) return
        const fade = Math.min(1, depth * 3)
        const isFocus = city.tier === 'focus'
        const isRegional = city.tier === 'regional'

        if (isFocus) {
          ctx.strokeStyle = `rgba(${GOLD}, ${0.5 * fade})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(sx, sy, 6, 0, Math.PI * 2)
          ctx.stroke()
          if (focusPulse > 0) {
            ctx.strokeStyle = `rgba(${GOLD}, ${(1 - focusPulse) * 0.7 * fade})`
            ctx.beginPath()
            ctx.arc(sx, sy, 6 + focusPulse * 14, 0, Math.PI * 2)
            ctx.stroke()
          }
        }

        const pulse = arrivals[i]
        if (pulse > 0) {
          ctx.strokeStyle = `rgba(${GOLD}, ${pulse * 0.8 * fade})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(sx, sy, 3 + (1 - pulse) * (isRegional ? 8 : 12), 0, Math.PI * 2)
          ctx.stroke()
        }

        ctx.fillStyle = `rgba(${GOLD}, ${fade * (isRegional ? 0.85 : 1)})`
        ctx.beginPath()
        ctx.arc(sx, sy, isFocus ? 3.2 : isRegional ? 1.6 : 2.4, 0, Math.PI * 2)
        ctx.fill()

        const labelThreshold = isRegional ? 0.55 : 0.2
        if (depth <= labelThreshold) return

        const fontSize = isRegional ? regionalLabelSize : labelSize
        ctx.font = `${isFocus ? 700 : 500} ${fontSize}px ${fontFamily}`
        const text = city.name.toUpperCase()
        const textWidth = ctx.measureText(text).width
        const onRight = sx > cx + R * 0.35
        const gap = isFocus ? 10 : 7
        const tx = onRight ? sx - gap : sx + gap
        const box = {
          x0: (onRight ? tx - textWidth : tx) - 2,
          x1: (onRight ? tx : tx + textWidth) + 2,
          y0: sy - fontSize / 2 - 2,
          y1: sy + fontSize / 2 + 2,
        }
        const collides = placedLabels.some(
          (b) => box.x0 < b.x1 && box.x1 > b.x0 && box.y0 < b.y1 && box.y1 > b.y0,
        )
        if (collides) return
        placedLabels.push(box)

        const labelFade = Math.min(1, (depth - labelThreshold) * 4)
        ctx.fillStyle = isFocus
          ? `rgba(${GOLD}, ${labelFade})`
          : `rgba(${WHITE}, ${(isRegional ? 0.42 : 0.62) * labelFade})`
        ctx.textAlign = onRight ? 'right' : 'left'
        ctx.fillText(text, tx, sy)
      })
    }

    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      canvas.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <div ref={containerRef} className={className}>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label={`Interactive globe showing ${CITIES.length} connected financial hubs, spanning fast-growing markets such as Blantyre, Lagos, Nairobi, Mumbai, Jakarta and São Paulo alongside established centres such as New York, London, Dubai, Singapore and Tokyo. Drag or use arrow keys to rotate.`}
        className="block size-full cursor-grab touch-pan-y rounded-full focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
      />
    </div>
  )
}
