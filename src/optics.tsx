'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { observeLens, type MapData } from './refraction.js'

// Large controls bend a patterned backdrop. Smaller lenses only need to
// displace the short rail under them by a couple of pixels.
const profiles = { action: 35, selection: 23, thumb: 6 }

export function Optics({
  profile = 'action',
  pointer = false,
}: {
  profile?: keyof typeof profiles
  pointer?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const id = 'fc-glass-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [map, setMap] = useState<MapData>()
  useEffect(() => {
    const layer = ref.current,
      host = layer?.parentElement
    if (!layer || !host || typeof matchMedia !== 'function') return
    const unsubscribe = observeLens(layer, setMap)
    if (!pointer) return unsubscribe
    const skip = matchMedia(
      '(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)',
    )
    let frame = 0
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || skip.matches) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const bounds = host.getBoundingClientRect()
        layer.style.setProperty('--fc-x', event.clientX - bounds.left + 'px')
        layer.style.setProperty('--fc-y', event.clientY - bounds.top + 'px')
      })
    }
    host.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      unsubscribe?.()
      host.removeEventListener('pointermove', move)
    }
  }, [pointer])
  return (
    <span
      aria-hidden="true"
      ref={ref}
      className="fc-optics"
      data-profile={profile}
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
                scale={profiles[profile]}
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
