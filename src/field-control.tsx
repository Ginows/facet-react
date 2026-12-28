'use client'
import { useId } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode, ReactElement } from 'react'
import { cx } from './internal.js'
export interface FieldMessage {
  label?: ReactNode
  hint?: ReactNode
  /** Overrides the hint and marks the input invalid. */
  error?: ReactNode
}
export type FieldControl = FieldMessage &
  Pick<Props<'input'>, 'id' | 'aria-describedby' | 'aria-invalid'>
export function useField({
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
  function wrap(control: ReactElement) {
    return label || note ? (
      <div className="fc-field">
        {label && (
          <label id={key + '-label'} htmlFor={key}>
            {label}
          </label>
        )}
        {control}
        {note && (
          <span
            id={key + '-note'}
            role={error ? 'alert' : undefined}
            className={cx('fc-note', !!error && 'fc-error')}
          >
            {note}
          </span>
        )}
      </div>
    ) : (
      control
    )
  }
  return { inputProps, wrap, labelId: label ? key + '-label' : undefined }
}
