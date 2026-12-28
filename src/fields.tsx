'use client'
import {
  fieldAppearance,
  type FieldAppearance,
  type ControlSize,
  type ControlVariant,
  type FieldVariant,
} from './variants.js'
import { Optics } from './optics.js'
import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { cx, Glyph } from './internal.js'
import { useField, type FieldMessage } from './field-control.js'
export interface InputProps extends Omit<Props<'input'>, 'size'>, FieldMessage {
  /** A number keeps the native character count attribute. */
  size?: ControlSize | number
  variant?: FieldVariant
}
export const Input = /* @__PURE__ */ forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, hint, error, size, variant, ...rest },
  ref,
) {
  const { wrap, inputProps } = useField({ label, hint, error, ...rest })
  return wrap(
    <input
      {...rest}
      {...inputProps}
      {...fieldAppearance(variant, size)}
      size={typeof size === 'number' ? size : undefined}
      className={cx('fc-input', className)}
      ref={ref}
    />,
  )
})
export interface TextareaProps extends Props<'textarea'>, FieldMessage, FieldAppearance {}
export const Textarea = /* @__PURE__ */ forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, label, hint, error, size, variant, ...rest }, ref) {
    const { wrap, inputProps } = useField({ label, hint, error, ...rest })
    return wrap(
      <textarea
        rows={4}
        {...rest}
        {...fieldAppearance(variant, size)}
        {...inputProps}
        className={cx('fc-input', className)}
        ref={ref}
      />,
    )
  },
)
export interface SelectProps extends Omit<Props<'select'>, 'size'>, FieldMessage {
  /** A number keeps the native visible row count. */
  size?: ControlSize | number
  variant?: FieldVariant
}
export const Select = /* @__PURE__ */ forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, label, hint, error, size, variant, ...rest },
  ref,
) {
  const { wrap, inputProps } = useField({ label, hint, error, ...rest })
  return wrap(
    <div className="fc-select">
      <select
        {...rest}
        {...fieldAppearance(variant, size)}
        size={typeof size === 'number' ? size : undefined}
        {...inputProps}
        className={cx('fc-input', className)}
        ref={ref}
      />
      {!rest.multiple && typeof size !== 'number' && <Glyph path="m6 9 6 6 6-6" />}
    </div>,
  )
})
export interface CheckProps extends Omit<Props<'input'>, 'type' | 'size' | 'children'> {
  label?: ReactNode
  size?: ControlSize
}
export const Checkbox = /* @__PURE__ */ forwardRef<HTMLInputElement, CheckProps>(function Checkbox(
  { label, className, size = 'md', ...rest },
  ref,
) {
  return (
    <label className="fc-choice" data-size={size}>
      <input {...rest} type="checkbox" ref={ref} className={cx('fc-native', className)} />
      <span className="fc-check">
        <Glyph path="m5 12 4 4L19 6" />
      </span>
      {label}
    </label>
  )
})
export interface SwitchProps extends CheckProps {
  variant?: ControlVariant
  /** Place the switch before the label in a tightly packed row. */
  placement?: 'start' | 'end'
}
export const Switch = /* @__PURE__ */ forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, className, size = 'md', variant = 'glass', placement = 'end', ...rest },
  ref,
) {
  return (
    <label
      className="fc-choice fc-switch"
      dir={rest.dir}
      data-size={size}
      data-variant={variant}
      data-placement={placement}
    >
      <input
        {...rest}
        type="checkbox"
        role="switch"
        ref={ref}
        className={cx('fc-native', className)}
      />
      <span aria-hidden className="fc-track">
        <span>
          {variant === 'glass' && (
            <Optics profile="thumb">
              <rect className="fc-switch-image" rx="50%" ry="50%" />
            </Optics>
          )}
        </span>
      </span>
      {label}
    </label>
  )
})
