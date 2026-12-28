'use client'

import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { observeLens, type MapData } from './refraction.js'
import { BackgroundImage } from './projection.js'

const strength = { action: 35, selection: 23 }

export function Optics({
  profile = 'action',
  pointer = false,
  children,
}: {
  profile?: keyof typeof strength | 'thumb'
  pointer?: boolean
  /** A known, decorative layer can be displaced directly, including on iOS. */
  children?: ReactNode
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const id = 'fc-glass-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [map, setMap] = useState<MapData>()
  const [background, setBackground] = useState<HTMLElement>()
  const local = Boolean(children)
  const project = local || Boolean(background)
  useEffect(() => {
    const layer = ref.current,
      host = layer?.parentElement
    if (!layer || !host || typeof matchMedia !== 'function') return
    // Only direct children can borrow the artwork. A dialog, nested card
    // or menu has its own surface even if it is rendered in this tree.
    const parent = host.parentElement
    const art =
      !local &&
      host.classList.contains('fc-button') &&
      parent?.classList.contains('fc-glass-background')
        ? parent
        : undefined
    setBackground(art)
    const unsubscribe = observeLens(layer, setMap, local || Boolean(art))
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
  }, [pointer, local, profile])
  const filter = 'url("#' + id + '")'
  return (
    <span
      aria-hidden="true"
      ref={ref}
      className="fc-optics"
      data-profile={profile}
      style={map && !project ? { backdropFilter: filter + ' saturate(1.04)' } : undefined}
    >
      {map && (
        <svg width={project ? map.width : 0} height={project ? map.height : 0} focusable="false">
          <defs>
            <filter
              id={id}
              x="0"
              y="0"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
              filterUnits={project ? 'userSpaceOnUse' : 'objectBoundingBox'}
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
                scale={profile === 'thumb' ? map.height : strength[profile]}
                xChannelSelector="R"
                yChannelSelector="G"
              />
              {profile === 'thumb' && (
                <>
                  {/* Smooth the silhouette after discrete pixel sampling. Only
                      the tiny rail is filtered. Text and the glass stay sharp. */}
                  <feGaussianBlur stdDeviation="0.85" edgeMode="duplicate" />
                  <feComponentTransfer>
                    <feFuncA type="linear" slope="1.73" intercept="-0.365" />
                  </feComponentTransfer>
                </>
              )}
            </filter>
          </defs>
          {project && (
            <g filter={filter}>{background ? <BackgroundImage source={background} /> : children}</g>
          )}
        </svg>
      )}
      <span className="fc-light" />
    </span>
  )
}
