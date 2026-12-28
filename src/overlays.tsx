'use client'
import type { SurfaceVariant } from './variants.js'
import { createContext, useContext, useCallback, useState, useRef } from 'react'
import { usePortalTheme } from './theme.js'
import type { ComponentPropsWithoutRef as Props, ReactElement, ReactNode } from 'react'
import * as D from '@radix-ui/react-dialog'
import * as M from '@radix-ui/react-dropdown-menu'
import * as T from '@radix-ui/react-tooltip'
import * as N from '@radix-ui/react-toast'
import { cx, Glyph } from './internal.js'
import { IconButton } from './surfaces.js'

export interface Popup {
  variant?: SurfaceVariant
  /** A single focusable element that accepts DOM props and a ref. */
  trigger: ReactElement
  className?: string
}
export interface DialogProps extends Omit<Props<typeof D.Root>, 'modal'>, Popup {
  title: ReactNode
  description?: ReactNode
  closeLabel?: string
  /** Preferred width, clamped to the viewport. Applies to side drawers too. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
}
export function Dialog({
  variant = 'solid',
  title,
  size = 'md',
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
          data-size={size}
          data-variant={variant}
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
  shortcut?: ReactNode
  danger?: boolean
}
export interface DropdownMenuProps extends Omit<Props<typeof M.Root>, 'children'>, Popup {
  items: readonly MenuItem[]
  align?: 'start' | 'center' | 'end'
}
export function DropdownMenu({
  variant = 'glass',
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
          data-variant={variant}
          className={cx('fc-menu', className)}
          align={align}
          sideOffset={6}
          collisionPadding={10}
        >
          {items.map(({ label, onSelect, disabled, danger, shortcut }, i) => (
            <M.Item
              key={i}
              className={cx('fc-item', danger && 'fc-error')}
              onSelect={onSelect}
              disabled={disabled}
            >
              {label}
              {shortcut && <span className="fc-shortcut">{shortcut}</span>}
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
  variant = 'solid',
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
            data-variant={variant}
            className={cx('fc-tooltip', className)}
          >
            {children}
          </T.Content>
        </T.Portal>
      </T.Root>
    </T.Provider>
  )
}
export interface ToastMessage {
  variant?: SurfaceVariant
  title: ReactNode
  description?: ReactNode
  duration?: number
}
type Notify = (message: string | ToastMessage) => () => void
const NoticeContext = createContext<Notify | null>(null)
export function useToast() {
  const notify = useContext(NoticeContext)
  if (!notify)
    throw new Error('Wrap this part of your app in <ToastProvider> before calling useToast().')
  return notify
}

export function ToastProvider({ children, ...props }: Props<typeof N.Provider>) {
  const next = useRef(0)
  const [messages, set] = useState<(ToastMessage & { id: number })[]>([])
  const dismiss = useCallback(
    (id: number) => set((current) => current.filter((item) => item.id !== id)),
    [],
  )
  const notify: Notify = useCallback(
    (message) => {
      const id = ++next.current
      const item = typeof message === 'string' ? { title: message } : message
      set((current) => [...current.slice(-2), { ...item, id }])
      return () => dismiss(id)
    },
    [dismiss],
  )
  return (
    <N.Provider {...props}>
      <NoticeContext.Provider value={notify}>{children}</NoticeContext.Provider>
      {messages.map(({ id, title, variant, description, duration }) => (
        <Toast
          key={id}
          variant={variant}
          title={title}
          duration={duration}
          onOpenChange={(open) => {
            if (!open) dismiss(id)
          }}
        >
          {description}
        </Toast>
      ))}
      <N.Viewport className="fc-viewport" />
    </N.Provider>
  )
}
export interface ToastProps extends Omit<Props<typeof N.Root>, 'asChild' | 'title'> {
  variant?: SurfaceVariant
  title: ReactNode
  closeLabel?: string
}
export function Toast({
  variant = 'glass',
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
      data-variant={variant}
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
