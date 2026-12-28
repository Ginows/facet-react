'use client'
import { createContext, useContext } from 'react'
import type { CSSProperties, ComponentPropsWithoutRef as Props } from 'react'
import { DirectionProvider, useDirection } from '@radix-ui/react-direction'
import { cx } from './internal.js'
type Mode = 'light' | 'dark' | 'system'
export interface Palette {
  /** Focus rings, selected text, switches and progress. */
  accent?: string
  /** Start and end hues for glass surfaces. Both default to your accent. */
  tintStart?: string
  tintEnd?: string
  bg?: string
  surface?: string
  text?: string
  muted?: string
  field?: string
  line?: string
  outline?: string
  track?: string
  wash?: string
  success?: string
  warning?: string
  danger?: string
}

export interface Brand {
  light?: Palette
  dark?: Palette
  /** A CSS font stack. Load the font in the host app. */
  fontFamily?: string
  headingFontFamily?: string
}

const TokenContext = createContext<{ mode?: Mode; brand?: Brand }>({})
function tokens(brand?: Brand) {
  if (!brand) return
  const vars: Record<string, string> = {}
  if (brand.fontFamily) vars['--facet-font'] = brand.fontFamily
  if (brand.headingFontFamily) vars['--facet-heading-font'] = brand.headingFontFamily
  for (const mode of ['light', 'dark'] as const) {
    const palette = brand[mode]
    if (!palette) continue
    for (const [key, value] of Object.entries(palette)) {
      if (value)
        vars['--fc-' + mode + '-' + key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())] = value
    }
  }
  return vars as CSSProperties
}
export function usePortalTheme() {
  const { mode, brand } = useContext(TokenContext)
  return { 'data-facet-theme': mode, style: tokens(brand), dir: useDirection() }
}
export interface ThemeProps extends Props<'div'> {
  dir?: 'rtl' | 'ltr'
  mode?: Mode
  brand?: Brand
}
export function Theme({ mode: requestedMode, brand, style, dir, className, ...props }: ThemeProps) {
  const direction = useDirection(dir)
  const { mode: parentMode, brand: parent } = useContext(TokenContext)
  const mode = requestedMode ?? parentMode ?? 'system'
  const merged =
    parent && brand
      ? {
          ...parent,
          ...brand,
          light: { ...parent.light, ...brand.light },
          dark: { ...parent.dark, ...brand.dark },
        }
      : (brand ?? parent)
  return (
    <DirectionProvider dir={direction}>
      <TokenContext.Provider value={{ mode, brand: merged }}>
        <div
          {...props}
          style={{ ...tokens(merged), ...style }}
          data-facet-theme={mode}
          dir={dir}
          className={cx('fc-theme', className)}
        />
      </TokenContext.Provider>
    </DirectionProvider>
  )
}
