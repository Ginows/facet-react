'use client'
import type { SurfaceVariant } from './variants.js'
import * as C from '@radix-ui/react-context-menu'
import * as M from '@radix-ui/react-menubar'
import type { ComponentPropsWithoutRef as Props } from 'react'
import { cx } from './internal.js'
import { usePortalTheme } from './theme.js'
import type { MenuItem, Popup } from './overlays.js'

export interface ContextMenuProps extends Omit<Props<typeof C.Root>, 'children'>, Popup {
  items: readonly MenuItem[]
}
export function ContextMenu({
  trigger,
  items,
  variant = 'glass',
  className,
  ...props
}: ContextMenuProps) {
  const theme = usePortalTheme()
  return (
    <C.Root {...props}>
      <C.Trigger asChild>{trigger}</C.Trigger>
      <C.Portal>
        <C.Content
          {...theme}
          data-variant={variant}
          collisionPadding={10}
          className={cx('fc-menu', className)}
        >
          {items.map(({ label, disabled, danger, onSelect, shortcut }, i) => (
            <C.Item
              key={i}
              className={cx('fc-item', danger && 'fc-error')}
              onSelect={onSelect}
              disabled={disabled}
            >
              {label}
              {shortcut && <span className="fc-shortcut">{shortcut}</span>}
            </C.Item>
          ))}
        </C.Content>
      </C.Portal>
    </C.Root>
  )
}

export interface MenubarProps extends Omit<Props<typeof M.Root>, 'children' | 'asChild'> {
  variant?: SurfaceVariant
  'aria-label': string
  menus: readonly {
    label: string
    value?: string
    items: readonly MenuItem[]
    disabled?: boolean
  }[]
}
export function Menubar({ menus, variant = 'glass', className, ...rest }: MenubarProps) {
  const theme = usePortalTheme()
  return (
    <M.Root {...rest} className={cx('fc-type fc-menubar', className)}>
      {menus.map(({ label, value = label, items, disabled }) => (
        <M.Menu key={value} value={value}>
          <M.Trigger disabled={disabled} className="fc-reset fc-menu-tab">
            {label}
          </M.Trigger>
          <M.Portal>
            <M.Content
              {...theme}
              data-variant={variant}
              className="fc-menu"
              align="start"
              sideOffset={6}
              collisionPadding={10}
            >
              {items.map(({ label, disabled, onSelect, danger, shortcut }, i) => (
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
        </M.Menu>
      ))}
    </M.Root>
  )
}
