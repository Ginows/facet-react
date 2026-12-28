'use client'
import { type ControlSize, type ControlVariant } from './variants.js'
import * as T from '@radix-ui/react-toggle'
import * as G from '@radix-ui/react-toggle-group'
import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef as Props } from 'react'
import { cx } from './internal.js'
import type { Option } from './selection.js'
import { Optics } from './optics.js'
import type { Controlled } from './state.js'
interface ToggleAppearance {
  size?: ControlSize
  variant?: ControlVariant
}
export interface ToggleProps extends Omit<Props<typeof T.Root>, 'asChild'>, ToggleAppearance {}
export const Toggle = /* @__PURE__ */ forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  { className, children, variant = 'glass', size = 'md', ...rest },
  ref,
) {
  return (
    <T.Root
      type="button"
      data-size={size}
      data-material={variant}
      className={cx('fc-button fc-toggle', className)}
      ref={ref}
      {...rest}
    >
      {variant === 'glass' && <Optics profile="selection" />}
      {children}
    </T.Root>
  )
})
interface MultipleChoice
  extends ToggleAppearance, Omit<Props<'div'>, 'defaultValue' | 'children' | 'dir'> {
  'aria-label': string
  options: readonly Option[]
  disabled?: boolean
  dir?: 'ltr' | 'rtl'
}
export type ToggleGroupProps = MultipleChoice &
  (({ multiple?: false } & Controlled<string>) | ({ multiple: true } & Controlled<string[]>))
export const ToggleGroup = /* @__PURE__ */ forwardRef<HTMLDivElement, ToggleGroupProps>(
  function ToggleGroup(
    {
      options,
      className,
      variant = 'glass',
      size = 'md',
      multiple,
      value,
      defaultValue,
      onValueChange,
      ...rest
    },
    ref,
  ) {
    const selection = multiple
      ? { type: 'multiple' as const, value, defaultValue, onValueChange }
      : { type: 'single' as const, value, defaultValue, onValueChange }
    return (
      <G.Root {...rest} {...selection} ref={ref} className={cx('fc-toggle-group', className)}>
        {options.map((o) => (
          <G.Item
            key={o.value}
            data-material={variant}
            data-size={size}
            value={o.value}
            disabled={o.disabled}
            aria-label={o['aria-label']}
            className="fc-button fc-toggle"
          >
            {variant === 'glass' && <Optics profile="selection" />}
            {o.label}
          </G.Item>
        ))}
      </G.Root>
    )
  },
)
