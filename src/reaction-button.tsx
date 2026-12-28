'use client'

import { forwardRef, useId, type ComponentPropsWithoutRef } from 'react'
import { SymbolArt, type GlassIconName } from './glass-icon.js'
import { useValue } from './state.js'
import { cx } from './internal.js'
import type { ControlSize, ControlVariant } from './variants.js'
import type { Tone } from './surfaces.js'

export interface ReactionButtonProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'children' | 'aria-label' | 'aria-pressed'
> {
  /** Keep this label stable when the pressed state changes, for example "Upvote". */
  'aria-label': string
  icon?: GlassIconName
  tone?: Tone
  variant?: ControlVariant
  size?: ControlSize
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  /** Optional display value. Your app owns the count and any persistence. */
  count?: number | string
}

const sizes = { sm: 19, md: 24, lg: 29 }
export const ReactionButton = /* @__PURE__ */ forwardRef<HTMLButtonElement, ReactionButtonProps>(
  function ReactionButton(
    {
      icon = 'heart',
      variant = 'glass',
      tone,
      size = 'md',
      pressed,
      defaultPressed = false,
      onPressedChange,
      count,
      className,
      type = 'button',
      onClick,
      'aria-describedby': description,
      ...props
    },
    ref,
  ) {
    const [active, toggle] = useValue(pressed, defaultPressed, onPressedChange)
    const countId = useId()
    const hasCount = count != null
    const control = (
      <button
        {...props}
        type={type}
        ref={ref}
        aria-pressed={active}
        data-size={size}
        data-variant={variant}
        data-icon={icon}
        aria-describedby={hasCount ? cx(description, countId) : description}
        className={cx('fc-type fc-reset fc-focus fc-reaction', className)}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) toggle(!active)
        }}
      >
        <SymbolArt
          name={icon}
          size={sizes[size]}
          tone={tone}
          finish={active ? variant : 'outline'}
        />
      </button>
    )
    // Keep changing totals in the description, outside the stable toggle
    // label. The native button spans both columns, including the number.
    return hasCount ? (
      <span className="fc-type fc-counted" data-size={size}>
        {control}
        <span id={countId}>{count}</span>
      </span>
    ) : (
      control
    )
  },
)
