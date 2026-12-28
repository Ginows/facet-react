export type MapData = { width: number; height: number; image: string }
let offsets: number[] | undefined
const maps = new Map<string, MapData>()

// Only encode offsets, never screen pixels. The browser samples the live backdrop.
// Use a smooth shoulder all the way to zero so the lip has no internal seam.
function displacement(width: number, height: number, radius: number): MapData | undefined {
  const key = [width, height, radius].join(':')
  const cached = maps.get(key)
  if (cached) {
    // Recency matters for repeating rows in long, resizable lists.
    maps.delete(key)
    maps.set(key, cached)
    return cached
  }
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
  offsets ??= Array.from({ length: 257 }, (_, i) => {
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

// A single observer measures all the live lenses. Hidden layers (including
// accessibility fallbacks) are reported with zero size and drop their map.
const listeners = new WeakMap<Element, (map?: MapData) => void>()
let observer: ResizeObserver | undefined
export function observeLens(layer: HTMLElement, update: (map?: MapData) => void) {
  if (
    typeof ResizeObserver === 'undefined' ||
    typeof CSS === 'undefined' ||
    !CSS.supports('backdrop-filter', 'url("#glass")')
  )
    return
  observer ??= new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const listener = listeners.get(target)
      if (!listener) continue
      const width = Math.round(contentRect.width)
      const height = Math.round(contentRect.height)
      if (!width || !height || width > 1600 || height > 160) {
        listener()
        continue
      }
      const corner = getComputedStyle(target).borderTopLeftRadius
      const r = parseFloat(corner) * (corner.endsWith('%') ? Math.min(width, height) / 100 : 1)
      listener(r > 0 ? displacement(width, height, r) : undefined)
    }
  })
  listeners.set(layer, update)
  observer.observe(layer)
  return () => {
    listeners.delete(layer)
    observer?.unobserve(layer)
  }
}
