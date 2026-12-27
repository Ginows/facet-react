'use client'
import { fieldAppearance, type FieldAppearance } from './variants.js'
import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef as Props } from 'react'
import { NumberField as N } from '@base-ui/react/number-field'
import { OTPField as O } from '@base-ui/react/otp-field'
import { useResetKey } from './state.js'
import { cx, Glyph } from './internal.js'
import { useField, type FieldControl } from './field-control.js'
export interface NumberInputProps
  extends
    FieldAppearance,
    FieldControl,
    Pick<
      Props<typeof N.Root>,
      | 'name'
      | 'form'
      | 'min'
      | 'max'
      | 'step'
      | 'format'
      | 'locale'
      | 'required'
      | 'readOnly'
      | 'disabled'
      | 'value'
      | 'defaultValue'
      | 'onValueChange'
      | 'onValueCommitted'
    > {
  className?: string
  'aria-label'?: string
  placeholder?: string
  incrementLabel?: string
  decrementLabel?: string
}
export const NumberInput = /* @__PURE__ */ forwardRef<HTMLInputElement, NumberInputProps>(
  function NumberInput(
    {
      variant,
      size,
      label,
      hint,
      error,
      id,
      'aria-invalid': invalid,
      'aria-describedby': described,
      'aria-label': ariaLabel,
      incrementLabel = 'Increase',
      decrementLabel = 'Decrease',
      placeholder,
      className,
      ...rest
    },
    ref,
  ) {
    const { wrap, inputProps } = useField({
      label,
      hint,
      error,
      id,
      'aria-invalid': invalid,
      'aria-describedby': described,
    })
    const reset = useResetKey(ref, rest.value !== undefined, rest.form)
    return wrap(
      <N.Root key={reset.key} {...rest} id={inputProps.id} className={cx('fc-number', className)}>
        <N.Group className="fc-input-group" {...fieldAppearance(variant, size)}>
          <N.Decrement aria-label={decrementLabel} className="fc-reset fc-focus fc-step-btn">
            <Glyph path="M5 12h14" />
          </N.Decrement>
          <N.Input
            ref={reset.ref}
            {...inputProps}
            placeholder={placeholder}
            aria-label={ariaLabel}
            className="fc-input"
          />
          <N.Increment aria-label={incrementLabel} className="fc-reset fc-focus fc-step-btn">
            <Glyph path="M5 12h14M12 5v14" />
          </N.Increment>
        </N.Group>
      </N.Root>,
    )
  },
)

export interface PinInputProps
  extends
    FieldAppearance,
    FieldControl,
    Pick<
      Props<typeof O.Root>,
      | 'name'
      | 'form'
      | 'autoComplete'
      | 'required'
      | 'readOnly'
      | 'disabled'
      | 'value'
      | 'defaultValue'
      | 'onValueChange'
      | 'onValueComplete'
      | 'mask'
      | 'validationType'
      | 'normalizeValue'
    > {
  label: string
  length?: number
  className?: string
}
export function PinInput({
  variant,
  size,
  label,
  hint,
  error,
  id,
  'aria-invalid': invalid,
  'aria-describedby': described,
  length = 6,
  className,
  ...rest
}: PinInputProps) {
  const { wrap, inputProps } = useField({
    label,
    hint,
    error,
    id,
    'aria-invalid': invalid,
    'aria-describedby': described,
  })
  const count = Number.isFinite(length) ? Math.max(1, Math.floor(length)) : 6
  const reset = useResetKey<HTMLDivElement>(null, rest.value !== undefined, rest.form)
  return wrap(
    <O.Root
      ref={reset.ref}
      key={reset.key}
      {...rest}
      id={inputProps.id}
      length={count}
      className={cx('fc-pin', className)}
    >
      {Array.from({ length: count }, (_, i) => (
        <O.Input
          {...fieldAppearance(variant, size)}
          key={i}
          aria-label={i === 0 ? undefined : label + ' ' + (i + 1) + ' / ' + count}
          aria-invalid={inputProps['aria-invalid']}
          aria-describedby={inputProps['aria-describedby']}
          className="fc-input"
        />
      ))}
    </O.Root>,
  )
}
