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
  const r = Math.min(radius, width / 2, height / 2)
  const rim = Math.min(r + 1, 8, height * 0.28)
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const x = col + 0.5 - width / 2,
        y = row + 0.5 - height / 2
      const u = Math.abs(x) - width / 2 + r,
        v = Math.abs(y) - height / 2 + r
      const nx = Math.max(u, 0),
        ny = Math.max(v, 0),
        length = Math.hypot(nx, ny)
      const depth = r - length - Math.min(0, Math.max(u, v))
      const t = Math.max(0, 1 - Math.max(depth, 0) / rim)
      const slope = 0.96 * t * t
      const shift = Math.sin(Math.asin(slope) - Math.asin(slope / 1.49))
      const i = (row * width + col) * 4
      field.data[i] = 128 - 171 * shift * Math.sign(x) * (length ? nx / length : Number(u >= v))
      field.data[i + 1] = 128 - 171 * shift * Math.sign(y) * (length ? ny / length : Number(v > u))
      field.data[i + 3] = 255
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
  strength = 12,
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
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || reduced.matches || simple.matches) return
      const box = host.getBoundingClientRect()
      layer.style.setProperty('--fc-x', e.clientX - box.left + 'px')
      layer.style.setProperty('--fc-y', e.clientY - box.top + 'px')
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
      const r = parseFloat(getComputedStyle(host).borderTopLeftRadius) || 8
      setMap(displacement(width, height, r))
    }
    const observer = supports ? new ResizeObserver(update) : undefined
    observer?.observe(layer)
    simple.addEventListener('change', update)
    return () => {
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
      style={map ? { backdropFilter: 'url("#' + id + '") saturate(1.16)' } : undefined}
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
