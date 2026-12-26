'use client'
import { createContext, useContext } from 'react'
import type {
  CSSProperties,
  ComponentPropsWithoutRef as Props,
  ReactElement,
  ReactNode,
} from 'react'
import * as D from '@radix-ui/react-dialog'
import * as M from '@radix-ui/react-dropdown-menu'
import * as T from '@radix-ui/react-tooltip'
import * as N from '@radix-ui/react-toast'
import { cx, Glyph } from './internal.js'
import { IconButton } from './surfaces.js'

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
function usePortalTheme() {
  const { mode, brand } = useContext(TokenContext)
  return { 'data-facet-theme': mode, style: tokens(brand) }
}
export interface ThemeProps extends Props<'div'> {
  mode?: Mode
  brand?: Brand
}
export function Theme({ mode = 'system', brand, style, className, ...props }: ThemeProps) {
  const parent = useContext(TokenContext).brand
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
    <TokenContext.Provider value={{ mode, brand: merged }}>
      <div
        {...props}
        style={{ ...tokens(merged), ...style }}
        data-facet-theme={mode}
        className={cx('fc-theme', className)}
      />
    </TokenContext.Provider>
  )
}
interface Popup {
  /** A single focusable element that accepts DOM props and a ref. */
  trigger: ReactElement
  className?: string
}
export interface DialogProps extends Omit<Props<typeof D.Root>, 'modal'>, Popup {
  title: ReactNode
  description?: ReactNode
  closeLabel?: string
}
export function Dialog({
  title,
  description,
  trigger,
  closeLabel = 'Close',
  className,
  children,
  ...rest
}: DialogProps) {
  const theme = usePortalTheme()
  return (
    <D.Root {...rest}>
      <D.Trigger asChild>{trigger}</D.Trigger>
      <D.Portal>
        <D.Overlay className="fc-shade" />
        <D.Content
          {...theme}
          className={cx('fc-dialog', className)}
          {...(!description ? { 'aria-describedby': undefined } : {})}
        >
          <D.Title>{title}</D.Title>
          {description && <D.Description>{description}</D.Description>}
          {children}
          <D.Close asChild>
            <IconButton className="fc-close" size="sm" aria-label={closeLabel}>
              <Glyph path="M6 6l12 12M6 18 18 6" />
            </IconButton>
          </D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  )
}
export const DialogClose = D.Close
export interface MenuItem {
  label: ReactNode
  onSelect?: (event: Event) => void
  disabled?: boolean
  danger?: boolean
}
export interface DropdownMenuProps extends Omit<Props<typeof M.Root>, 'children'>, Popup {
  items: readonly MenuItem[]
  align?: 'start' | 'center' | 'end'
}
export function DropdownMenu({
  items,
  trigger,
  align = 'end',
  className,
  ...rest
}: DropdownMenuProps) {
  const theme = usePortalTheme()
  return (
    <M.Root {...rest}>
      <M.Trigger asChild>{trigger}</M.Trigger>
      <M.Portal>
        <M.Content
          {...theme}
          className={cx('fc-menu', className)}
          align={align}
          sideOffset={6}
          collisionPadding={10}
        >
          {items.map(({ label, onSelect, disabled, danger }, i) => (
            <M.Item
              key={i}
              className={cx('fc-item', danger && 'fc-error')}
              onSelect={onSelect}
              disabled={disabled}
            >
              {label}
            </M.Item>
          ))}
        </M.Content>
      </M.Portal>
    </M.Root>
  )
}
export interface TooltipProps extends Omit<Props<typeof T.Root>, 'children'>, Popup {
  children: ReactNode
  side?: 'top' | 'bottom' | 'left' | 'right'
}
export function Tooltip({
  trigger,
  children,
  className,
  side = 'top',
  delayDuration = 400,
  ...rest
}: TooltipProps) {
  const theme = usePortalTheme()
  return (
    <T.Provider>
      <T.Root delayDuration={delayDuration} {...rest}>
        <T.Trigger asChild>{trigger}</T.Trigger>
        <T.Portal>
          <T.Content
            {...theme}
            side={side}
            sideOffset={7}
            collisionPadding={8}
            className={cx('fc-tooltip', className)}
          >
            {children}
          </T.Content>
        </T.Portal>
      </T.Root>
    </T.Provider>
  )
}
export function ToastProvider({ children, ...props }: Props<typeof N.Provider>) {
  return (
    <N.Provider {...props}>
      {children}
      <N.Viewport className="fc-viewport" />
    </N.Provider>
  )
}
export interface ToastProps extends Omit<Props<typeof N.Root>, 'asChild' | 'title'> {
  title: ReactNode
  closeLabel?: string
}
export function Toast({
  title,
  children,
  closeLabel = 'Dismiss',
  className,
  ...props
}: ToastProps) {
  const theme = usePortalTheme()
  return (
    <N.Root
      {...theme}
      {...props}
      style={{ ...theme.style, ...props.style }}
      className={cx('fc-toast', className)}
    >
      <div>
        <N.Title>{title}</N.Title>
        {children && <N.Description>{children}</N.Description>}
      </div>
      <N.Close asChild>
        <IconButton aria-label={closeLabel} size="sm">
          <Glyph path="M6 6l12 12M6 18 18 6" />
        </IconButton>
      </N.Close>
    </N.Root>
  )
}
