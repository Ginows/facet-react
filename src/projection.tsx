'use client'

import { useLayoutEffect, useRef } from 'react'
import { observeSize } from './refraction.js'

// Only the selected, decorative pixels go into the filter. Never clone
// interactive nodes, take a page snapshot or read cross-origin image data.
function place(image: SVGGraphicsElement, box: DOMRectReadOnly, view: DOMRectReadOnly) {
  const svg = image.ownerSVGElement!
  const sx = svg.width.baseVal.value / view.width,
    sy = svg.height.baseVal.value / view.height
  const values = {
    x: (box.left - view.left) * sx,
    y: (box.top - view.top) * sy,
    width: box.width * sx,
    height: box.height * sy,
  }
  for (const [name, value] of Object.entries(values)) {
    const next = String(Math.round(value * 100) / 100)
    if (image.getAttribute(name) !== next) image.setAttribute(name, next)
  }
}

// A changing label in a flex row can move every other button without
// resizing those buttons. Observe the row once, including its direct
// children, and measure all glass positions before writing coordinates.
const groups = new WeakMap<HTMLElement, ReturnType<typeof watchBackground>>()

function watchBackground(source: HTMLElement) {
  const paint = source.firstElementChild!
  const images = new Set<SVGForeignObjectElement>()
  const sync = () => {
    const box = paint.getBoundingClientRect()
    const views = Array.from(
      images,
      (image) => [image, image.ownerSVGElement!.getBoundingClientRect()] as const,
    )
    for (const [image, view] of views) {
      if (view.width && view.height) place(image, box, view)
    }
  }
  let pending = false
  const schedule = () => {
    if (pending) return
    pending = true
    queueMicrotask(() => {
      pending = false
      if (images.size) sync()
    })
  }
  let sizes: (() => void)[] = []
  const changes = new MutationObserver((records) => {
    if (records.some((record) => record.type === 'childList')) watch()
    schedule()
  })
  function clear() {
    sizes.forEach((off) => off())
    changes.disconnect()
  }
  function watch() {
    clear()
    const attrs = { attributes: true, attributeFilter: ['class', 'style', 'dir', 'hidden'] }
    changes.observe(source, { ...attrs, childList: true })
    sizes = Array.from(source.children, (child) => {
      changes.observe(child, attrs)
      return observeSize(child, schedule)
    })
    for (let ancestor = source.parentElement; ancestor; ancestor = ancestor.parentElement) {
      changes.observe(ancestor, { attributes: true, attributeFilter: ['dir'] })
    }
  }
  watch()
  source.addEventListener('scroll', schedule, { passive: true })
  return {
    images,
    schedule,
    stop() {
      clear()
      source.removeEventListener('scroll', schedule)
    },
  }
}

export function BackgroundImage({ source }: { source: HTMLElement }) {
  const ref = useRef<SVGForeignObjectElement>(null)
  useLayoutEffect(() => {
    const layer = ref.current!
    const group = groups.get(source) ?? watchBackground(source)
    groups.set(source, group)
    group.images.add(layer)
    group.schedule()
    return () => {
      group.images.delete(layer)
      if (!group.images.size) {
        group.stop()
        groups.delete(source)
      }
    }
  }, [source])
  return (
    <foreignObject ref={ref}>
      <span className="fc-art" />
    </foreignObject>
  )
}

// Let Radix place the actual range, including RTL, inverted, stepped and
// overlapping thumbs. The lens only follows its bounds and never owns a value.
export function SliderImage() {
  const railRef = useRef<SVGRectElement>(null)
  const inkRef = useRef<SVGForeignObjectElement>(null)
  useLayoutEffect(() => {
    const base = railRef.current!,
      ink = inkRef.current!
    const rail = base.closest('.fc-slider')!.querySelector('.fc-rail')!
    const range = rail.firstElementChild!
    // Radix positions the wrapper. The handle inside it stretches briefly on press.
    const anchor = base.closest('.fc-thumb')!.parentElement!
    const sync = () => {
      const view = anchor.getBoundingClientRect()
      if (!view.width || !view.height) return
      // Read both positions before changing either SVG element during a drag.
      const line = rail.getBoundingClientRect()
      const fill = range.getBoundingClientRect()
      place(base, line, view)
      place(ink, fill, view)
    }
    sync()
    const resize = observeSize(rail, sync)
    const changes = new MutationObserver(sync)
    changes.observe(range, { attributes: true, attributeFilter: ['style'] })
    // The thumb can move independently of the range when its alignment
    // changes or Radix measures the handle for the first time.
    changes.observe(anchor, { attributes: true, attributeFilter: ['style'] })
    return () => {
      resize()
      changes.disconnect()
    }
  }, [])
  return (
    <>
      <rect ref={railRef} fill="var(--facet-track)" rx="2.5" />
      <foreignObject ref={inkRef}>
        <span className="fc-range-image" />
      </foreignObject>
    </>
  )
}
