'use client'

import { useId, type CSSProperties } from 'react'
import { cx } from './internal.js'
import type { Tone } from './surfaces.js'

// Only the silhouette and the path of the small reflection depend on the icon.
// A downward vote mirrors the shape, but keeps its light at the top.
const arrow =
  'M13.45 4.65Q16 1.8 18.55 4.65L28.7 16Q30.6 18.55 27.1 18.55H22.25V26.2Q22.25 29 19.45 29H12.55Q9.75 29 9.75 26.2V18.55H4.9Q1.4 18.55 3.3 16Z'
const shapes = {
  heart: {
    path: 'M16 28.7C14.3 28.7 2.2 19.55 2.2 11.85C2.2 4.3 10.36 1.05 15.34 6.57Q16 7.3 16.66 6.57C21.64 1.05 29.8 4.3 29.8 11.85C29.8 19.55 17.7 28.7 16 28.7Z',
    shine: 'M5.05 11.75C5.13 8.33 7.62 6.63 10.1 6.96M20.1 7.75C21.9 6.42 24.36 6.9 25.55 8.53',
    tone: 'danger',
  },
  upvote: { path: arrow, shine: 'M6.85 15.72L15.24 6.31Q16 5.45 16.95 6.46', tone: 'accent' },
  downvote: {
    path: arrow,
    shine: 'M12.1 9.9V6.81Q12.1 5.4 13.55 5.4H18.9M5.98 16.1H8.9',
    tone: 'accent',
  },
  bookmark: {
    path: 'M5.7 7.8Q5.7 3.4 10.1 3.4H21.9Q26.3 3.4 26.3 7.8V27Q26.3 30 23.8 28.6L16 23.6L8.2 28.6Q5.7 30 5.7 27Z',
    shine: 'M8.25 12.3V8.46Q8.25 5.94 10.7 5.94H17',
    tone: 'accent',
  },
  star: {
    path: 'M14.1 4.27Q16 .63 17.9 4.27L21.14 10.12L27.95 11.45Q31.6 12.15 29.01 14.93L24.25 19.84L24.98 26.55Q25.36 30.26 21.98 28.58L16 25.41L10.02 28.58Q6.64 30.26 7.02 26.55L7.75 19.84L2.99 14.93Q.4 12.15 4.05 11.45L10.86 10.12Z',
    shine: 'M5.87 13.74L12.43 12.43L15.85 6.13',
    tone: 'warning',
  },
  spark: {
    path: 'M14.35 3.56Q16 -.4 17.65 3.56C19.98 10.46 21.54 12.02 28.44 14.35Q32.4 16 28.44 17.65C21.5 19.99 19.99 21.5 17.65 28.44Q16 32.4 14.35 28.44C12.01 21.5 10.5 19.99 3.56 17.65Q-.4 16 3.56 14.35C10.46 12.02 12.02 10.46 14.35 3.56Z',
    shine: 'M7.46 15.95Q13.25 13.96 15.88 7.57',
    tone: 'accent',
  },
  bolt: {
    path: 'M17.96 2.9C19.41 1.21 21.61 2.33 21.09 4.48L19.11 12.43H25Q28.21 12.43 26.05 15.17L13.67 29.22C12.14 30.94 10.12 29.72 10.64 27.56L12.75 19.51H7Q3.8 19.51 5.96 16.79Z',
    shine: 'M8.7 17.11L17.35 7.37',
    tone: 'warning',
  },
  check: {
    path: 'M3.3 17.41Q1.55 15.66 3.3 13.94L5.52 11.72Q7.25 9.97 9 11.72L13.18 15.94L23.15 5.84Q24.88 4.1 26.65 5.84L29.05 8.25Q30.8 9.99 29.05 11.73L15.06 26.13Q13.2 28 11.42 26.13Z',
    shine: 'M5.64 15.71L7.27 14.04L10.74 17.5M16.36 16.15L24.86 7.66',
    tone: 'success',
  },
} as const

export type GlassIconName = keyof typeof shapes
export interface GlassIconProps {
  name: GlassIconName
  /** In CSS pixels. A CSS length such as 1em also works. */
  size?: number | string
  tone?: Tone
  /** Omit inside a labeled control. */
  'aria-label'?: string
  className?: string
  style?: CSSProperties
}

export function GlassIcon(props: GlassIconProps) {
  return <SymbolArt {...props} finish="glass" />
}

/** Internal renderer shared by reactions, ratings and standalone icons. */
export function SymbolArt({
  name,
  size = 24,
  tone,
  className,
  style,
  'aria-label': label,
  finish,
}: GlassIconProps & { finish: 'glass' | 'solid' | 'outline' }) {
  const shape = shapes[name]
  const id = 'fc-i-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glass = finish === 'glass'
  const transform = name === 'downvote' ? 'translate(0 32) scale(1 -1)' : undefined
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden={!label || undefined}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
      className={cx('fc-symbol', className)}
      data-icon={name}
      data-finish={finish}
      data-tone={tone ?? shape.tone}
      style={style}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {glass && (
        <defs>
          <linearGradient id={id + '-fill'} x1=".26" y1="0" x2=".64" y2="1">
            <stop stopColor="var(--fc-color)" />
            <stop offset=".18" stopColor="var(--fc-bright)" stopOpacity=".84" />
            <stop offset=".46" stopColor="var(--fc-color)" stopOpacity=".42" />
            <stop offset=".78" stopColor="var(--fc-color)" stopOpacity=".92" />
            <stop offset="1" stopColor="var(--fc-deep)" />
          </linearGradient>
          <radialGradient
            id={id + '-light'}
            cx=".69"
            cy=".88"
            r=".75"
            gradientTransform="translate(0 .31) scale(1 .69)"
          >
            <stop stopColor="var(--fc-flare)" />
            <stop offset=".54" stopColor="var(--fc-flare)" stopOpacity=".05" />
            <stop offset=".74" stopColor="var(--fc-bright)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--fc-color)" stopOpacity=".56" />
          </radialGradient>
          <linearGradient id={id + '-edge'} x1="0" y1=".37" x2=".87" y2=".71">
            <stop stopColor="var(--fc-deep)" />
            <stop offset=".29" stopColor="var(--fc-color)" />
            <stop offset=".56" stopColor="var(--fc-deep)" />
            <stop offset=".88" stopColor="var(--fc-deep)" stopOpacity=".75" />
            <stop offset="1" stopColor="var(--fc-color)" />
          </linearGradient>
          <linearGradient id={id + '-shine'} x1="0" y1="0" x2=".62" y2=".85">
            <stop stopColor="white" />
            <stop offset=".52" stopColor="white" stopOpacity=".98" />
            <stop offset="1" stopColor="white" stopOpacity=".14" />
          </linearGradient>
        </defs>
      )}
      <g transform={transform}>
        <path
          d={shape.path}
          className="fc-symbol-body"
          strokeWidth={finish === 'outline' ? 2.35 : 1.46}
          fill={glass ? 'url(#' + id + '-fill)' : finish === 'outline' ? 'none' : 'currentColor'}
          stroke={glass ? 'url(#' + id + '-edge)' : 'currentColor'}
        />
        {glass && (
          <path className="fc-symbol-light" d={shape.path} fill={'url(#' + id + '-light)'} />
        )}
      </g>
      {glass && (
        <path
          className="fc-symbol-light"
          d={shape.shine}
          strokeWidth="1.68"
          stroke={'url(#' + id + '-shine)'}
          fill="none"
        />
      )}
    </svg>
  )
}
