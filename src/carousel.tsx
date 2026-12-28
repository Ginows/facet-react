'use client'
import { Surface } from './layout.js'
import type { SurfaceVariant } from './variants.js'
import { useRef } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { useDirection } from '@radix-ui/react-direction'
import { cx, Glyph } from './internal.js'
import { IconButton } from './surfaces.js'
import { useValue, type Controlled } from './state.js'

export interface CarouselProps
  extends Omit<Props<'section'>, 'defaultValue' | 'children' | 'dir'>, Controlled<number> {
  'aria-label': string
  /** Slides are indexed from zero. Only the visible slide is mounted. */
  items: readonly ReactNode[]
  /** Inline controls sit below the slide. Glass and solid float over its bottom edge. */
  variant?: 'inline' | SurfaceVariant
  loop?: boolean
  dir?: 'ltr' | 'rtl'
  previousLabel?: string
  nextLabel?: string
}
export function Carousel({
  items,
  value,
  defaultValue = 0,
  onValueChange,
  loop = false,
  variant = 'inline',
  previousLabel = 'Previous slide',
  nextLabel = 'Next slide',
  dir,
  className,
  ...rest
}: CarouselProps) {
  const [active, select] = useValue(value, defaultValue, onValueChange)
  const direction = useDirection(dir)
  const start = useRef<{ x: number; y: number } | undefined>(undefined)
  const count = items.length
  if (!count) return null
  const index = Math.max(0, Math.min(count - 1, Math.floor(active) || 0))
  function step(delta: number) {
    const next = index + delta
    if (loop || (next >= 0 && next < count)) select((next + count) % count)
  }
  const controls = (
    <>
      <IconButton
        aria-label={previousLabel}
        disabled={!loop && index === 0}
        size="sm"
        onClick={() => step(-1)}
      >
        <Glyph path="M15 6l-6 6 6 6" />
      </IconButton>
      <span>
        {index + 1} / {count}
      </span>
      <IconButton
        aria-label={nextLabel}
        disabled={!loop && index === count - 1}
        size="sm"
        onClick={() => step(1)}
      >
        <Glyph path="M9 6l6 6-6 6" />
      </IconButton>
    </>
  )
  return (
    <section
      aria-roledescription="carousel"
      dir={direction}
      {...rest}
      data-variant={variant}
      className={cx('fc-type fc-carousel', className)}
    >
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fc-stage"
        onTouchStart={(e) => {
          const touch = e.touches[0]
          start.current =
            e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : undefined
        }}
        onTouchCancel={() => {
          start.current = undefined
        }}
        onTouchEnd={(e) => {
          if (!start.current) return
          const dx = e.changedTouches[0].clientX - start.current.x,
            dy = e.changedTouches[0].clientY - start.current.y
          start.current = undefined
          if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5)
            step((dx < 0 ? 1 : -1) * (direction === 'rtl' ? -1 : 1))
        }}
      >
        <div
          role="group"
          aria-roledescription="slide"
          aria-label={index + 1 + ' of ' + count}
          key={index}
        >
          {items[index]}
        </div>
      </div>
      {count > 1 &&
        (variant === 'inline' ? (
          <div className="fc-car-controls">{controls}</div>
        ) : (
          <Surface className="fc-car-controls" variant={variant} padding={5} elevation="raised">
            {controls}
          </Surface>
        ))}
    </section>
  )
}
