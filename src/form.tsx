'use client'
import { fieldAppearance, type FieldAppearance } from './variants.js'
import { cloneElement, forwardRef, useState } from 'react'
import type {
  ComponentPropsWithoutRef as Props,
  ReactNode,
  ReactElement,
  SyntheticEvent,
  CSSProperties,
} from 'react'
import { cx, Glyph } from './internal.js'
import { useField, type FieldControl } from './field-control.js'
import { type InputProps, Input } from './fields.js'
import { IconButton } from './surfaces.js'

export interface FormProps extends Props<'form'> {
  gap?: CSSProperties['gap']
  /** Optional enhancement. Handles valid submissions and prevents navigation. */
  onValues?: (data: FormData, event: SyntheticEvent<HTMLFormElement>) => void
}
export const Form = /* @__PURE__ */ forwardRef<HTMLFormElement, FormProps>(function Form(
  { onValues, onSubmit, className, gap = 16, style, ...rest },
  ref,
) {
  return (
    <form
      {...rest}
      className={cx('fc-type fc-form', className)}
      style={{ gap, ...style }}
      ref={ref}
      onSubmit={
        onValues
          ? (event) => {
              onSubmit?.(event)
              if (event.defaultPrevented) return
              event.preventDefault()
              const submitter = (event.nativeEvent as SubmitEvent).submitter
              onValues(new FormData(event.currentTarget, submitter), event)
            }
          : onSubmit
      }
    />
  )
})

export const Label = /* @__PURE__ */ forwardRef<HTMLLabelElement, Props<'label'>>(function Label(
  { className, ...props },
  ref,
) {
  return <label {...props} className={cx('fc-type fc-label', className)} ref={ref} />
})
export interface FieldProps extends FieldControl {
  /** A single labelable control accepting id and ARIA attributes. */
  children: ReactElement<Pick<Props<'input'>, 'id' | 'aria-describedby' | 'aria-invalid'>>
}
export function Field({ children, ...props }: FieldProps) {
  const { wrap, inputProps } = useField({ ...children.props, ...props })
  return wrap(cloneElement(children, inputProps))
}

export interface InputGroupProps extends InputProps {
  start?: ReactNode
  end?: ReactNode
}
export const InputGroup = /* @__PURE__ */ forwardRef<HTMLInputElement, InputGroupProps>(
  function InputGroup({ start, end, label, hint, error, className, size, variant, ...props }, ref) {
    const { wrap, inputProps } = useField({ label, hint, error, ...props })
    return wrap(
      <div className="fc-input-group" {...fieldAppearance(variant, size)}>
        {start != null && <div className="fc-affix">{start}</div>}
        <input
          {...props}
          {...inputProps}
          size={typeof size === 'number' ? size : undefined}
          className={cx('fc-input', className)}
          ref={ref}
        />
        {end != null && <div className="fc-affix">{end}</div>}
      </div>,
    )
  },
)

export interface PasswordInputProps extends Omit<InputProps, 'type'> {
  showLabel?: string
  hideLabel?: string
}
export const PasswordInput = /* @__PURE__ */ forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    { showLabel = 'Show password', hideLabel = 'Hide password', ...props },
    ref,
  ) {
    const [visible, show] = useState(false)
    return (
      <InputGroup
        ref={ref}
        autoComplete="current-password"
        {...props}
        type={visible ? 'text' : 'password'}
        end={
          <IconButton
            size="sm"
            disabled={props.disabled}
            aria-label={visible ? hideLabel : showLabel}
            onClick={() => show(!visible)}
          >
            <Glyph
              path={
                'M2 12Q12 -3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0' +
                (visible ? 'M3 3l18 18' : '')
              }
            />
          </IconButton>
        }
      />
    )
  },
)

export type TimePickerProps = Omit<InputProps, 'type' | 'size'> & FieldAppearance
export const TimePicker = /* @__PURE__ */ forwardRef<HTMLInputElement, TimePickerProps>(
  function TimePicker(props, ref) {
    return <Input ref={ref} {...props} type="time" />
  },
)
