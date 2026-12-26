'use client'
import { Optics } from './optics.js'
import { forwardRef, useId } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { cx, Glyph } from './internal.js'
interface FieldProps {
  label?: ReactNode
  hint?: ReactNode
  /** Overrides the hint and marks the input invalid. */
  error?: ReactNode
}
type FieldControl = FieldProps & Pick<Props<'input'>, 'id' | 'aria-describedby' | 'aria-invalid'>
function useField({
  label,
  hint,
  error,
  id,
  'aria-describedby': description,
  'aria-invalid': invalid,
}: FieldControl) {
  const generated = useId()
  const key = id ?? generated
  const note = error || hint
  const inputProps = {
    id: key,
    'aria-invalid': error ? true : invalid,
    'aria-describedby': cx(description, note ? key + '-note' : undefined) || undefined,
  }
  function wrap(control: ReactNode) {
    return label || note ? (
      <div className="fc-field">
        {label && <label htmlFor={key}>{label}</label>}
        {control}
        {note && (
          <span id={key + '-note'} className={cx('fc-note', !!error && 'fc-error')}>
            {note}
          </span>
        )}
      </div>
    ) : (
      control
    )
  }
  return { inputProps, wrap }
}
export interface InputProps extends Props<'input'>, FieldProps {}
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, hint, error, ...rest },
  ref,
) {
  const { wrap, inputProps } = useField({ label, hint, error, ...rest })
  return wrap(<input {...rest} {...inputProps} className={cx('fc-input', className)} ref={ref} />)
})
export interface TextareaProps extends Props<'textarea'>, FieldProps {}
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, label, hint, error, ...rest },
  ref,
) {
  const { wrap, inputProps } = useField({ label, hint, error, ...rest })
  return wrap(
    <textarea rows={4} {...rest} {...inputProps} className={cx('fc-input', className)} ref={ref} />,
  )
})
export interface SelectProps extends Props<'select'>, FieldProps {}
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, label, hint, error, ...rest },
  ref,
) {
  const { wrap, inputProps } = useField({ label, hint, error, ...rest })
  return wrap(
    <div className="fc-select">
      <select {...rest} {...inputProps} className={cx('fc-input', className)} ref={ref} />
      {!rest.multiple && !rest.size && <Glyph path="m6 9 6 6 6-6" />}
    </div>,
  )
})
export interface CheckProps extends Omit<Props<'input'>, 'type' | 'size' | 'children'> {
  label?: ReactNode
}
export const Checkbox = forwardRef<HTMLInputElement, CheckProps>(function Checkbox(
  { label, className, ...rest },
  ref,
) {
  return (
    <label className="fc-choice">
      <input {...rest} type="checkbox" ref={ref} className={cx('fc-native', className)} />
      <span className="fc-check">
        <Glyph path="m5 12 4 4L19 6" />
      </span>
      {label}
    </label>
  )
})
export const Switch = forwardRef<HTMLInputElement, CheckProps>(function Switch(
  { label, className, ...rest },
  ref,
) {
  return (
    <label className="fc-choice fc-switch">
      <input
        {...rest}
        type="checkbox"
        role="switch"
        ref={ref}
        className={cx('fc-native', className)}
      />
      <span aria-hidden className="fc-track">
        <span>
          <Optics strength={15} />
        </span>
      </span>
      {label}
    </label>
  )
})
