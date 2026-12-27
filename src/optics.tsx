'use client'

import { useEffect, useId, useRef, useState } from 'react'

type MapData = { width: number; height: number; image: string }
const maps = new Map<string, MapData>()

// Only encode offsets, never screen pixels. The browser samples the live backdrop.
// Use a smooth shoulder all the way to zero so the lip has no internal seam.
function displacement(width: number, height: number, radius: number): MapData | undefined {
  const key = [width, height, radius].join(':')
  if (maps.has(key)) return maps.get(key)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const field = ctx.createImageData(width, height)
  const r = Math.min(Math.max(1, radius), width / 2, height / 2)
  const rim = Math.min(r, 12, height * 0.32)
  // Snell's law for an air-to-glass interface. Only the curved shoulder bends
  // light. Precompute the slope profile once, then mirror one quadrant.
  const offsets = Array.from({ length: 257 }, (_, i) => {
    const slope = 0.98 * (i / 256) ** 1.6
    return 191 * Math.tan(Math.asin(slope) - Math.asin(slope / 1.49))
  })
  const paint = (x: number, y: number, dx: number, dy: number) => {
    const i = 4 * (y * width + x)
    field.data[i] = 128 + dx
    field.data[i + 1] = 128 + dy
    field.data[i + 3] = 255
  }
  for (let y = 0; y < height / 2; y++) {
    for (let x = 0; x < width / 2; x++) {
      const u = r - x - 0.5,
        v = r - y - 0.5
      const ax = Math.max(u, 0),
        ay = Math.max(v, 0),
        length = Math.sqrt(ax * ax + ay * ay)
      const depth = r - length - Math.min(0, Math.max(u, v))
      const t = Math.max(0, 1 - Math.max(depth, 0) / rim)
      const distance = offsets[Math.round(256 * t)]
      const dx = distance * (length ? ax / length : Number(u >= v))
      const dy = distance * (length ? ay / length : Number(v > u))
      paint(x, y, dx, dy)
      paint(width - x - 1, y, -dx, dy)
      paint(x, height - y - 1, dx, -dy)
      paint(width - x - 1, height - y - 1, -dx, -dy)
    }
  }
  ctx.putImageData(field, 0, 0)
  const map = { width, height, image: canvas.toDataURL() }
  if (maps.size >= 32) maps.delete(maps.keys().next().value!)
  maps.set(key, map)
  return map
}

/** A progressive enhancement. The base styles also work without SVG backdrop filters. */
export function Optics({
  strength = 35,
  pointer = false,
}: {
  strength?: number
  pointer?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const id = 'fc-glass-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [map, setMap] = useState<MapData>()
  useEffect(() => {
    const layer = ref.current,
      host = layer?.parentElement
    if (!layer || !host || typeof matchMedia !== 'function') return
    const simple = matchMedia(
      '(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)',
    )
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || reduced.matches || simple.matches) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = host.getBoundingClientRect()
        layer.style.setProperty('--fc-x', e.clientX - box.left + 'px')
        layer.style.setProperty('--fc-y', e.clientY - box.top + 'px')
      })
    }
    if (pointer) host.addEventListener('pointermove', move, { passive: true })
    const supports =
      typeof ResizeObserver !== 'undefined' &&
      typeof CSS !== 'undefined' &&
      CSS.supports('backdrop-filter', 'url("#glass")')
    const update = () => {
      const width = layer.offsetWidth,
        height = layer.offsetHeight
      if (simple.matches || !supports || !width || !height || width > 1600 || height > 160) {
        setMap(undefined)
        return
      }
      const corner = getComputedStyle(host).borderTopLeftRadius
      const radius = parseFloat(corner) * (corner.endsWith('%') ? Math.min(width, height) / 100 : 1)
      setMap(radius > 0 ? displacement(width, height, radius) : undefined)
    }
    const observer = supports ? new ResizeObserver(update) : undefined
    observer?.observe(layer)
    simple.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      simple.removeEventListener('change', update)
      if (pointer) host.removeEventListener('pointermove', move)
    }
  }, [pointer])
  return (
    <span
      aria-hidden="true"
      ref={ref}
      className="fc-optics"
      style={map ? { backdropFilter: 'url("#' + id + '") saturate(1.04)' } : undefined}
    >
      {map && (
        <svg width="0" height="0" focusable="false">
          <defs>
            <filter
              id={id}
              x="0"
              y="0"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
              filterUnits="objectBoundingBox"
            >
              <feImage
                href={map.image}
                x="0"
                y="0"
                width={map.width}
                height={map.height}
                preserveAspectRatio="none"
                result="bending"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="bending"
                scale={strength}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}
    </span>
  )
}
