'use client'
import { useId } from 'react'
import type { ComponentPropsWithoutRef as Props, MouseEventHandler, ReactNode } from 'react'
import * as P from '@radix-ui/react-popover'
import * as H from '@radix-ui/react-hover-card'
import * as A from '@radix-ui/react-alert-dialog'
import { cx } from './internal.js'
import { Dialog, type DialogProps, type Popup } from './overlays.js'
import { usePortalTheme } from './theme.js'
import { Button } from './surfaces.js'

interface Position {
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
}
export interface PopoverProps extends Omit<Props<typeof P.Root>, 'children'>, Popup, Position {
  'aria-label': string
  children: ReactNode
}
export function Popover({
  variant = 'glass',
  trigger,
  children,
  side = 'bottom',
  align = 'center',
  className,
  'aria-label': label,
  ...rest
}: PopoverProps) {
  const theme = usePortalTheme()
  return (
    <P.Root {...rest}>
      <P.Trigger asChild>{trigger}</P.Trigger>
      <P.Portal>
        <P.Content
          {...theme}
          data-variant={variant}
          className={cx('fc-popup fc-type', className)}
          side={side}
          align={align}
          aria-label={label}
          sideOffset={8}
          collisionPadding={12}
        >
          {children}
        </P.Content>
      </P.Portal>
    </P.Root>
  )
}
export const PopoverClose = P.Close

export interface HoverCardProps extends Omit<Props<typeof H.Root>, 'children'>, Popup, Position {
  children: ReactNode
}
export function HoverCard({
  variant = 'glass',
  trigger,
  children,
  side = 'top',
  align = 'center',
  openDelay = 320,
  className,
  ...rest
}: HoverCardProps) {
  const theme = usePortalTheme()
  return (
    <H.Root {...rest} openDelay={openDelay}>
      <H.Trigger asChild>{trigger}</H.Trigger>
      <H.Portal>
        <H.Content
          {...theme}
          data-variant={variant}
          className={cx('fc-type fc-popup', className)}
          side={side}
          align={align}
          sideOffset={8}
          collisionPadding={12}
        >
          {children}
        </H.Content>
      </H.Portal>
    </H.Root>
  )
}

export interface DrawerProps extends DialogProps {
  side?: 'left' | 'right' | 'top' | 'bottom'
}
export function Drawer({ side = 'right', className, ...props }: DrawerProps) {
  return <Dialog {...props} className={cx('fc-drawer', 'fc-drawer-' + side, className)} />
}

interface Decision extends Popup {
  title: string
  description: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
  onConfirm: MouseEventHandler<HTMLButtonElement>
}
export interface AlertDialogProps extends Omit<Props<typeof A.Root>, 'children'>, Decision {}
export function AlertDialog({
  variant = 'solid',
  trigger,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger,
  onConfirm,
  className,
  ...rest
}: AlertDialogProps) {
  const theme = usePortalTheme()
  return (
    <A.Root {...rest}>
      <A.Trigger asChild>{trigger}</A.Trigger>
      <A.Portal>
        <A.Overlay className="fc-shade" />
        <A.Content
          {...theme}
          data-variant={variant}
          className={cx('fc-dialog fc-confirm', className)}
        >
          <A.Title>{title}</A.Title>
          <A.Description>{description}</A.Description>
          <div className="fc-decisions">
            <A.Cancel asChild>
              <Button variant="secondary">{cancelLabel}</Button>
            </A.Cancel>
            <A.Action asChild>
              <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </A.Action>
          </div>
        </A.Content>
      </A.Portal>
    </A.Root>
  )
}
export interface PopconfirmProps
  extends Decision, Position, Omit<Props<typeof P.Root>, 'children' | 'modal'> {}
export function Popconfirm({
  variant = 'glass',
  title,
  description,
  side = 'top',
  align = 'center',
  trigger,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger,
  onConfirm,
  className,
  ...rest
}: PopconfirmProps) {
  const id = useId()
  const theme = usePortalTheme()
  return (
    <P.Root {...rest}>
      <P.Trigger asChild>{trigger}</P.Trigger>
      <P.Portal>
        <P.Content
          {...theme}
          data-variant={variant}
          aria-labelledby={id}
          aria-describedby={id + '-detail'}
          className={cx('fc-popup fc-confirm fc-type', className)}
          side={side}
          align={align}
          sideOffset={8}
          collisionPadding={12}
        >
          <strong id={id}>{title}</strong>
          <div id={id + '-detail'}>{description}</div>
          <div className="fc-decisions">
            <P.Close asChild>
              <Button size="sm" variant="secondary">
                {cancelLabel}
              </Button>
            </P.Close>
            <P.Close asChild>
              <Button size="sm" variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </P.Close>
          </div>
        </P.Content>
      </P.Portal>
    </P.Root>
  )
}
