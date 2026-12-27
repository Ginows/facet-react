import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef as Props } from 'react'
import { Button, type ButtonProps } from './surfaces.js'
import { cx } from './internal.js'

export interface ButtonGroupProps extends Props<'div'> {
  'aria-label': string
  orientation?: 'horizontal' | 'vertical'
}
export const ButtonGroup = /* @__PURE__ */ forwardRef<HTMLDivElement, ButtonGroupProps>(
  function ButtonGroup({ orientation = 'horizontal', className, ...props }, ref) {
    return (
      <div
        ref={ref}
        {...props}
        className={cx('fc-btn-group', className)}
        data-axis={orientation}
        role="group"
      />
    )
  },
)

export interface FloatingActionButtonProps extends ButtonProps {
  'aria-label': string
  /** Fixed to the viewport by default. Local placement needs a positioned parent. */
  placement?: 'fixed' | 'local'
}
export const FloatingActionButton = /* @__PURE__ */ forwardRef<
  HTMLButtonElement,
  FloatingActionButtonProps
>(function FloatingActionButton(
  { placement = 'fixed', className, variant = 'solid', size = 'lg', ...props },
  ref,
) {
  return (
    <Button
      ref={ref}
      className={cx('fc-fab', className)}
      data-placement={placement}
      variant={variant}
      size={size}
      {...props}
    />
  )
})
