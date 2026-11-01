'use client'

import { useEffect, useRef } from 'react'
import { geoEquirectangular, geoInterpolate, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import landTopology from 'world-atlas/land-110m.json'

type City = { name: string; lat: number; lon: number }

const CITIES: City[] = [
  { name: 'New York', lat: 40.71, lon: -74.01 },
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'Zurich', lat: 47.38, lon: 8.54 },
  { name: 'Dubai', lat: 25.2, lon: 55.27 },
  { name: 'Mumbai', lat: 19.08, lon: 72.88 },
  { name: 'Singapore', lat: 1.35, lon: 103.82 },
  { name: 'Hong Kong', lat: 22.32, lon: 114.17 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 },
  { name: 'São Paulo', lat: -23.55, lon: -46.63 },
  { name: 'Johannesburg', lat: -26.2, lon: 28.05 },
]

const ROUTES: [string, string][] = [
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
]

const GOLD = '217, 178, 76'
const WHITE = '255, 255, 255'
const DOT_STEP_DEG = 1.25
const ARC_SEGMENTS = 72
const ARC_PERIOD_MS = 7000
const ARC_STAGGER_MS = 480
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
    return { points, toIndex: CITIES.indexOf(b) }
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

    const state = {
      lon0: 20,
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

        const strokeRange = (from: number, to: number, alpha: number, width: number) => {
          ctx.strokeStyle = `rgba(${GOLD}, ${alpha})`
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

        strokeRange(0, ARC_SEGMENTS, 0.14, 1)

        if (reducedMotion) {
          strokeRange(0, ARC_SEGMENTS, 0.55, 1.1)
          return
        }

        const local = elapsed - index * ARC_STAGGER_MS
        if (local < 0) return
        const phase = (local % ARC_PERIOD_MS) / ARC_PERIOD_MS
        const head = Math.min(1, phase / 0.35)
        const tail = Math.max(0, Math.min(1, (phase - 0.12) / 0.35))
        const headIndex = Math.round(head * ARC_SEGMENTS)
        const tailIndex = Math.round(tail * ARC_SEGMENTS)
        if (headIndex > tailIndex) strokeRange(tailIndex, headIndex, 0.95, 1.4)

        if (head < 1) {
          const p = projected[headIndex]
          if (p.on) {
            ctx.fillStyle = `rgb(${GOLD})`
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
      ctx.font = `500 ${labelSize}px ${fontFamily}`
      ctx.textBaseline = 'middle'
      cityVectors.forEach(([x, y, z], i) => {
        const [sx, sy, depth] = project(x, y, z)
        if (depth <= 0.02) return
        const fade = Math.min(1, depth * 3)

        const pulse = arrivals[i]
        if (pulse > 0) {
          ctx.strokeStyle = `rgba(${GOLD}, ${pulse * 0.8 * fade})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(sx, sy, 3 + (1 - pulse) * 12, 0, Math.PI * 2)
          ctx.stroke()
        }

        ctx.fillStyle = `rgba(${GOLD}, ${fade})`
        ctx.beginPath()
        ctx.arc(sx, sy, 2.4, 0, Math.PI * 2)
        ctx.fill()

        if (depth > 0.2) {
          ctx.fillStyle = `rgba(${WHITE}, ${0.62 * Math.min(1, (depth - 0.2) * 4)})`
          const onRight = sx > cx + R * 0.35
          ctx.textAlign = onRight ? 'right' : 'left'
          ctx.fillText(CITIES[i].name.toUpperCase(), onRight ? sx - 7 : sx + 7, sy)
        }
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
        aria-label="Interactive globe showing connections between New York, London, Zurich, Dubai, Mumbai, Singapore, Hong Kong, Tokyo, Sydney, São Paulo and Johannesburg. Drag or use arrow keys to rotate."
        className="block size-full cursor-grab touch-pan-y rounded-full focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
      />
    </div>
  )
}
