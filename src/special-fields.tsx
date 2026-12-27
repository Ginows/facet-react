'use client'
import { fieldAppearance, type FieldAppearance } from './variants.js'
import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import * as R from '@radix-ui/react-radio-group'
import { useField, type FieldControl } from './field-control.js'
import { cx, Glyph } from './internal.js'
import { Button } from './surfaces.js'
import { useFormValue, type Controlled } from './state.js'

export interface FileUploadProps
  extends
    Omit<Props<'input'>, 'value' | 'defaultValue' | 'type' | 'size' | 'children'>,
    Pick<FieldControl, 'label' | 'hint' | 'error'> {
  onFilesChange?: (files: File[]) => void
  prompt?: ReactNode
  clearLabel?: string
}
export function FileUpload({
  label,
  hint,
  error,
  onFilesChange,
  className,
  onChange,
  disabled,
  prompt = 'Choose a file or drop it here',
  clearLabel = 'Clear files',
  ...rest
}: FileUploadProps) {
  const { wrap, inputProps } = useField({ label, hint, error, ...rest })
  const [files, update] = useState<File[]>([])
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const form = ref.current?.form
    if (!form) return
    function reset(event: Event) {
      queueMicrotask(() => {
        if (!event.defaultPrevented) update([])
      })
    }
    form.addEventListener('reset', reset)
    return () => form.removeEventListener('reset', reset)
  }, [rest.form])
  return wrap(
    <div className={cx('fc-upload-wrap', className)}>
      <div className="fc-upload">
        <Glyph path="M12 16V3m-6 6 6-6 6 6M4 16v4h16v-4" />
        <span>{prompt}</span>
        <input
          {...rest}
          {...inputProps}
          type="file"
          ref={ref}
          aria-label={
            rest['aria-label'] ?? (!label && typeof prompt === 'string' ? prompt : undefined)
          }
          disabled={disabled}
          onChange={(event) => {
            const next = Array.from(event.currentTarget.files ?? [])
            update(next)
            onFilesChange?.(next)
            onChange?.(event)
          }}
        />
      </div>
      <div role="status" className="fc-upload-status">
        {files.length > 0 && (
          <>
            <ul>
              {files.map((file, i) => (
                <li key={i}>
                  {file.name} <span className="fc-note">· {Math.ceil(file.size / 1024)} KB</span>
                </li>
              ))}
            </ul>
            <Button
              size="sm"
              variant="ghost"
              disabled={disabled}
              onClick={() => {
                if (ref.current) {
                  ref.current.value = ''
                  ref.current.focus()
                }
                update([])
                onFilesChange?.([])
              }}
            >
              {clearLabel}
            </Button>
          </>
        )}
      </div>
    </div>,
  )
}

export interface ColorPickerProps extends FieldAppearance, FieldControl, Controlled<string> {
  name?: string
  disabled?: boolean
  className?: string
  label: string
  pickerLabel?: string
}
const hex = /^#[0-9a-f]{6}$/i
/** Pairs the browser color picker with an editable, copyable hex code. */
export function ColorPicker({
  name,
  value,
  defaultValue = '#005d62',
  onValueChange,
  disabled,
  className,
  pickerLabel,
  size,
  variant,
  ...field
}: ColorPickerProps) {
  const { wrap, inputProps } = useField(field)
  const [draft, setDraft] = useState<string>()
  const { current, update, ref } = useFormValue(value, defaultValue, onValueChange, () =>
    setDraft(undefined),
  )
  const color = hex.test(current) ? current : '#000000'
  return wrap(
    <div {...fieldAppearance(variant, size)} className={cx('fc-color fc-input-group', className)}>
      <input
        type="color"
        ref={ref}
        disabled={disabled}
        aria-label={pickerLabel ?? 'Choose ' + field.label}
        value={color}
        onChange={(e) => {
          setDraft(undefined)
          update(e.target.value)
        }}
      />
      <input
        {...inputProps}
        type="text"
        name={name}
        disabled={disabled}
        value={draft ?? color}
        maxLength={7}
        autoComplete="off"
        spellCheck={false}
        pattern="#[a-fA-F0-9]{6}"
        required
        className="fc-input"
        onBlur={() => setDraft(undefined)}
        onChange={(e) => {
          const next = e.target.value
          const normalized = next.startsWith('#') ? next : '#' + next
          if (hex.test(normalized)) {
            setDraft(undefined)
            update(normalized)
          } else setDraft(next)
        }}
      />
    </div>,
  )
}

export interface RatingProps extends Controlled<number> {
  'aria-label': string
  name?: string
  max?: number
  disabled?: boolean
  required?: boolean
  getLabel?: (value: number) => string
  className?: string
}
export function Rating({
  'aria-label': label,
  name,
  max = 5,
  value,
  defaultValue,
  onValueChange,
  disabled,
  required,
  getLabel = (n) => n + (n === 1 ? ' star' : ' stars'),
  className,
}: RatingProps) {
  const count = Number.isFinite(max) ? Math.max(1, Math.floor(max)) : 5
  return (
    <R.Root
      aria-label={label}
      orientation="horizontal"
      name={name}
      required={required}
      disabled={disabled}
      className={cx('fc-rating', className)}
      value={value === undefined ? undefined : value ? String(value) : null}
      defaultValue={defaultValue ? String(defaultValue) : undefined}
      onValueChange={(v) => onValueChange?.(Number(v))}
    >
      {Array.from({ length: count }, (_, i) => (
        <R.Item
          key={i}
          value={String(i + 1)}
          aria-label={getLabel(i + 1)}
          className="fc-focus fc-reset"
        >
          <svg
            viewBox="0 0 24 24"
            width="23"
            height="23"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.75"
          >
            <path d="M12 2.5l3 6.1 6.8 1-4.9 4.8 1.15 6.75L12 18l-6.05 3.15 1.15-6.75-4.9-4.8 6.8-1z" />
          </svg>
        </R.Item>
      ))}
    </R.Root>
  )
}
