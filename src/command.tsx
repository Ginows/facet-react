'use client'
import { Command as C } from 'cmdk'
import { Dialog, type DialogProps } from './overlays.js'
import { useValue } from './state.js'
import { cx, Glyph } from './internal.js'
import type { ReactNode } from 'react'

export interface CommandItem {
  label: string
  value?: string
  keywords?: string[]
  icon?: ReactNode
  shortcut?: ReactNode
  disabled?: boolean
  onSelect: () => void
}
export interface CommandProps extends Omit<DialogProps, 'title' | 'children' | 'description'> {
  title?: string
  placeholder?: string
  empty?: ReactNode
  items: readonly CommandItem[]
}
export function Command({
  title = 'Commands',
  placeholder = 'Search commands…',
  empty = 'No matching commands',
  open,
  defaultOpen = false,
  onOpenChange,
  items,
  className,
  ...rest
}: CommandProps) {
  const [active, toggle] = useValue(open, defaultOpen, onOpenChange)
  return (
    <Dialog
      {...rest}
      open={active}
      onOpenChange={toggle}
      title={title}
      className={cx('fc-command', className)}
    >
      <C label={title} loop>
        <div className="fc-command-input">
          <Glyph path="M17 17l4 4M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0" />
          <C.Input placeholder={placeholder} />
        </div>
        <C.List>
          <C.Empty>{empty}</C.Empty>
          {items.map(({ label, value = label, icon, shortcut, keywords, disabled, onSelect }) => (
            <C.Item
              className="fc-item"
              key={value}
              value={value}
              disabled={disabled}
              keywords={[label, ...(keywords ?? [])]}
              onSelect={() => {
                toggle(false)
                onSelect()
              }}
            >
              {icon}
              {label}
              {shortcut && <span className="fc-shortcut">{shortcut}</span>}
            </C.Item>
          ))}
        </C.List>
      </C>
    </Dialog>
  )
}
