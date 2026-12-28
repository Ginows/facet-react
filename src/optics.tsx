'use client'

import { useLayoutEffect, useId, useRef, useState } from 'react'
import { observeLens, type MapData } from './refraction.js'
import { BackgroundImage, SliderImage } from './projection.js'

const strength = { action: 35, selection: 23 }
type Profile = keyof typeof strength | 'switch' | 'slider'
type Source =
  | { kind: 'project'; art?: HTMLElement }
  | { kind: 'video'; video: HTMLVideoElement }
  | { kind: 'backdrop' | 'rim' }
type Lens = (Source & { map: MapData }) | 'css-switch'

// CSS.supports(url(...)) reports syntax support even where a live backdrop
// stays flat. Only the moving switch rail needs the WebKit CSS workaround.
function sourceFor(
  profile: Profile,
  art?: HTMLElement,
  unavailable?: HTMLVideoElement,
): Source | 'css-switch' {
  const webkit = CSS.supports('-webkit-backdrop-filter', 'blur(1px)')
  if (webkit && profile === 'switch') return 'css-switch'
  if (profile === 'switch' || profile === 'slider') return { kind: 'project' }
  const video = art?.firstElementChild?.querySelector('video')
  if (art && !video) return { kind: 'project', art }
  if (
    !webkit &&
    !CSS.supports('-moz-appearance', 'none') &&
    CSS.supports('backdrop-filter', 'url("#glass")')
  )
    return { kind: 'backdrop' }
  if (video && video !== unavailable) return { kind: 'video', video }
  return { kind: 'rim' }
}

export function Optics({
  profile = 'action',
  pointer = false,
}: {
  profile?: Profile
  pointer?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const baseId = 'fc-glass-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [lens, setLens] = useState<Lens>()
  const [unavailable, setUnavailable] = useState<HTMLVideoElement>()
  const canvas = useRef<HTMLCanvasElement>(null)
  const thumb = profile === 'switch' || profile === 'slider'
  useLayoutEffect(() => {
    const layer = ref.current,
      host = layer?.parentElement
    if (!layer || !host || typeof CSS === 'undefined') return
    // Only direct children can borrow the artwork. A dialog, nested card
    // or menu has its own surface even if it is rendered in this tree.
    const parent = host.parentElement
    const art =
      !thumb &&
      host.classList.contains('fc-button') &&
      parent?.classList.contains('fc-glass-background')
        ? parent
        : undefined
    let stop: (() => void) | undefined
    const connect = () => {
      stop?.()
      const source = sourceFor(profile, art, unavailable)
      if (source === 'css-switch') return setLens(source)
      stop = observeLens(layer, (map) => setLens(map && { ...source, map }), source.kind)
    }
    connect()
    const paint = art?.firstElementChild
    const changes = paint && new MutationObserver(connect)
    if (paint) changes?.observe(paint, { childList: true })
    return () => {
      changes?.disconnect()
      stop?.()
    }
  }, [thumb, profile, unavailable])

  useLayoutEffect(() => {
    const layer = ref.current,
      host = layer?.parentElement
    if (!pointer || !layer || !host || typeof matchMedia !== 'function') return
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
      host.removeEventListener('pointermove', move)
    }
  }, [pointer])

  const source = lens === 'css-switch' ? undefined : lens
  const map = source?.map
  const project = source?.kind === 'project'
  const video = source?.kind === 'video' ? source.video : undefined
  useLayoutEffect(() => {
    const target = canvas.current
    if (!video || !target || !map || thumb) return
    let cancelled = false
    let stop: (() => void) | void
    const fallback = () => {
      if (!cancelled) setUnavailable(video)
    }
    void import('./video.js')
      .then(({ projectVideo }) => {
        if (!cancelled) stop = projectVideo(video, target, map, strength[profile], fallback)
      })
      .catch(fallback)
    return () => {
      cancelled = true
      stop?.()
      target.getContext('2d')?.clearRect(0, 0, target.width, target.height)
    }
  }, [map, video, thumb, profile])

  // WebKit can reuse the previous filter output if only feImage changes.
  const id = baseId + '-' + map?.revision
  const filter = 'url("#' + id + '")'
  return (
    <span
      aria-hidden="true"
      ref={ref}
      className="fc-optics"
      data-profile={profile}
      style={
        source?.kind === 'backdrop' ? { backdropFilter: filter + ' saturate(1.04)' } : undefined
      }
    >
      {lens === 'css-switch' && <span className="fc-switch-fallback" />}
      {video && map ? (
        <canvas ref={canvas} width={map.width} height={map.height} />
      ) : source?.kind === 'rim' ? (
        <span
          className="fc-optics-rim"
          style={{ maskImage: 'url("' + source.map.image.src + '")' }}
        />
      ) : (
        map && (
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
                  href={map.image.src}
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
                  scale={thumb ? map.height : strength[profile]}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
                {thumb && (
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
              <g filter={filter}>
                {source.art && <BackgroundImage source={source.art} />}
                {profile === 'slider' && <SliderImage />}
                {profile === 'switch' && <rect className="fc-switch-image" rx="50%" ry="50%" />}
              </g>
            )}
          </svg>
        )
      )}
      <span className="fc-light" />
    </span>
  )
}
