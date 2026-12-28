type Renderer = 'project' | 'backdrop' | 'rim' | 'video'
export type MapData = {
  width: number
  height: number
  image: HTMLImageElement
  ready: Promise<boolean>
  revision: number
}
let revision = 0
let offsets: number[] | undefined
const maps = new Map<string, MapData>()

// Only encode offsets, never screen pixels. Both rendering paths reuse these maps.
// Use a smooth shoulder all the way to zero so the lip has no internal seam.
function displacement(
  w: number,
  h: number,
  radius: number,
  profile: string | undefined,
  rimOnly: boolean,
): MapData | undefined {
  const thumb = profile === 'slider' || profile === 'switch'
  const key = [w, h, radius, thumb ? profile : 'edge', rimOnly].join(':')
  const cached = maps.get(key)
  if (cached) {
    // Recency matters for repeating rows in long, resizable lists.
    maps.delete(key)
    maps.set(key, cached)
    return cached
  }
  const rate = thumb && w <= 64 && h <= 64 ? 3 : 1
  const width = w * rate,
    height = h * rate
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const field = ctx.createImageData(width, height)
  const r = Math.min(Math.max(1, radius * rate), width / 2, height / 2)
  const rim = Math.min(r, 12, height * 0.32)
  // Snell's law for an air-to-glass interface. Only the curved shoulder bends
  // light. Precompute the slope profile once, then mirror one quadrant.
  offsets ??= Array.from({ length: 257 }, (_, i) => {
    const slope = 0.98 * (i / 256) ** 1.6
    return 191 * Math.tan(Math.asin(slope) - Math.asin(slope / 1.49))
  })
  const paint = (x: number, y: number, dx: number, dy: number) => {
    const i = 4 * (y * width + x)
    field.data[i] = rimOnly ? 0 : 128 + dx
    field.data[i + 1] = rimOnly ? 0 : 128 + dy
    // When the compositor cannot displace a live backdrop, use the same
    // optical shoulder as an alpha mask. The flat center stays untouched.
    field.data[i + 3] = rimOnly ? 5 * Math.sqrt(dx * dx + dy * dy) : 255
  }
  for (let y = 0; y < height / 2; y++) {
    for (let x = 0; x < width / 2; x++) {
      let dx, dy
      if (thumb) {
        // A small convex lens magnifies the rail through the middle and
        // rejoins the unfiltered line at the two sides without a seam.
        const u = 1 - (2 * x + 1) / width,
          v = 1 - (2 * y + 1) / height
        // Preserve the fill endpoint on a slider. Most of the magnification
        // belongs across the narrow rail, not along its value axis.
        dx = (profile === 'slider' ? 20 : 64) * u * (1 - u ** 12)
        dy = 64 * v * (1 - u ** 6) * (1 - v ** 12)
      } else {
        const u = r - x - 0.5,
          v = r - y - 0.5
        const ax = Math.max(u, 0),
          ay = Math.max(v, 0),
          length = Math.sqrt(ax * ax + ay * ay)
        const depth = r - length - Math.min(0, Math.max(u, v))
        const t = Math.max(0, 1 - Math.max(depth, 0) / rim)
        const distance = offsets[Math.round(256 * t)]
        dx = distance * (length ? ax / length : Number(u >= v))
        dy = distance * (length ? ay / length : Number(v > u))
      }
      paint(x, y, dx, dy)
      paint(width - x - 1, y, -dx, dy)
      paint(x, height - y - 1, dx, -dy)
      paint(width - x - 1, height - y - 1, -dx, -dy)
    }
  }
  ctx.putImageData(field, 0, 0)
  // Decode once before installing feImage. WebKit can cache an empty
  // result when the filter runs before its displacement image is available.
  const image = new Image()
  image.src = canvas.toDataURL()
  const ready = image.decode().then(
    () => true,
    () => false,
  )
  const map = { width: w, height: h, image, ready, revision: ++revision }
  if (maps.size >= 32) maps.delete(maps.keys().next().value!)
  maps.set(key, map)
  return map
}

// A single observer measures all the live lenses. Hidden layers (including
// accessibility fallbacks) are reported with zero size and drop their map.
type Resize = (size: DOMRectReadOnly) => void
const listeners = new WeakMap<Element, Set<Resize>>()
let observer: ResizeObserver | undefined
export function observeSize(element: Element, listener: Resize) {
  observer ??= new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries)
      listeners.get(target)?.forEach((fn) => fn(contentRect))
  })
  let group = listeners.get(element)
  if (!group) {
    group = new Set()
    listeners.set(element, group)
    observer.observe(element)
  }
  group.add(listener)
  return () => {
    group.delete(listener)
    if (!group.size) {
      listeners.delete(element)
      observer?.unobserve(element)
    }
  }
}

export function observeLens(
  layer: HTMLElement,
  update: (map?: MapData) => void,
  renderer: Renderer,
) {
  if (
    typeof ResizeObserver === 'undefined' ||
    typeof CSS === 'undefined' ||
    (renderer === 'project' && !CSS.supports('filter', 'url("#glass")'))
  )
    return
  let pending: MapData | undefined
  const stop = observeSize(layer, (contentRect) => {
    pending = undefined
    const width = Math.round(contentRect.width)
    const height = Math.round(contentRect.height)
    if (!width || !height || width > 1600 || height > 160) {
      update()
      return
    }
    const corner = getComputedStyle(layer).borderTopLeftRadius
    const r = parseFloat(corner) * (corner.endsWith('%') ? Math.min(width, height) / 100 : 1)
    const map =
      r > 0 ? displacement(width, height, r, layer.dataset.profile, renderer === 'rim') : undefined
    if (!map) return update()
    pending = map
    void map.ready.then((ok) => {
      if (pending === map) update(ok ? map : undefined)
    })
  })
  return () => {
    pending = undefined
    stop()
  }
}
