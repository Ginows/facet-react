'use client'
import * as A from '@radix-ui/react-accordion'
import * as C from '@radix-ui/react-collapsible'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { cx, Glyph } from './internal.js'
import type { Controlled } from './state.js'
import type { Option } from './selection.js'

interface AccordionBase extends Omit<Props<'div'>, 'defaultValue' | 'children' | 'dir'> {
  variant?: 'lines' | 'cards'
  items: readonly (Option & { content: ReactNode })[]
  dir?: 'ltr' | 'rtl'
  disabled?: boolean
}
export type AccordionProps = AccordionBase &
  (({ multiple?: false } & Controlled<string>) | ({ multiple: true } & Controlled<string[]>))
export function Accordion({
  items,
  variant = 'lines',
  multiple,
  value,
  defaultValue,
  onValueChange,
  className,
  ...rest
}: AccordionProps) {
  const selection = multiple
    ? { type: 'multiple' as const, value, defaultValue, onValueChange }
    : { type: 'single' as const, collapsible: true, value, defaultValue, onValueChange }
  return (
    <A.Root
      {...rest}
      data-variant={variant}
      {...selection}
      className={cx('fc-type fc-accordion', className)}
    >
      {items.map(({ label, value, content, disabled }) => (
        <A.Item key={value} className="fc-accordion-row" value={value} disabled={disabled}>
          <A.Header>
            <A.Trigger className="fc-reset fc-focus fc-disclose">
              {label}
              <Glyph path="m6 9 6 6 6-6" />
            </A.Trigger>
          </A.Header>
          <A.Content className="fc-disclosed">
            <div>{content}</div>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  )
}
export interface CollapsibleProps extends Omit<Props<typeof C.Root>, 'asChild'> {
  label: ReactNode
}
export function Collapsible({ label, children, className, ...rest }: CollapsibleProps) {
  return (
    <C.Root {...rest} className={cx('fc-type fc-collapsible', className)}>
      <C.Trigger className="fc-reset fc-focus fc-disclose">
        {label}
        <Glyph path="m6 9 6 6 6-6" />
      </C.Trigger>
      <C.Content className="fc-disclosed">
        <div>{children}</div>
      </C.Content>
    </C.Root>
  )
}
