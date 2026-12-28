'use client'
import { fieldAppearance, type FieldAppearance, type SurfaceVariant } from './variants.js'
import { forwardRef } from 'react'
import type { ReactNode } from 'react'
import { Combobox as C } from '@base-ui/react/combobox'
import { Autocomplete as A } from '@base-ui/react/autocomplete'
import { cx, Glyph } from './internal.js'
import { useField, type FieldControl } from './field-control.js'
import { usePortalTheme } from './theme.js'
import { useResetKey, type Controlled } from './state.js'

interface SearchField extends FieldAppearance, FieldControl {
  popupVariant?: SurfaceVariant
  placeholder?: string
  name?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  'aria-label'?: string
  className?: string
  empty?: ReactNode
}
export interface SearchOption {
  value: string
  label: string
  disabled?: boolean
}
interface Options extends SearchField {
  options: readonly SearchOption[]
  triggerLabel?: string
}
export interface ComboboxProps extends Options, Controlled<string | null> {}
export interface MultiSelectProps extends Options, Controlled<string[]> {
  removeLabel?: (label: string) => string
}

function Results({
  choices,
  labelId,
  ariaLabel,
  empty,
  variant,
}: {
  variant: SurfaceVariant
  labelId?: string
  ariaLabel?: string
  choices: Map<string, SearchOption>
  empty: ReactNode
}) {
  const theme = usePortalTheme()
  return (
    <C.Portal>
      <C.Positioner {...theme} className="fc-search-position" sideOffset={6} collisionPadding={10}>
        <C.Popup data-variant={variant} className="fc-type fc-search-popup">
          <C.Empty className="fc-search-empty">{empty}</C.Empty>
          <C.List aria-labelledby={ariaLabel ? undefined : labelId} aria-label={ariaLabel}>
            {(key: string) => (
              <C.Item
                key={key}
                value={key}
                disabled={choices.get(key)?.disabled}
                className="fc-item"
              >
                {choices.get(key)?.label}
                <C.ItemIndicator className="fc-item-check">
                  <Glyph path="m5 12 4 4L19 6" />
                </C.ItemIndicator>
              </C.Item>
            )}
          </C.List>
        </C.Popup>
      </C.Positioner>
    </C.Portal>
  )
}

function catalog(options: readonly SearchOption[]) {
  const choices = new Map(options.map((o) => [o.value, o]))
  return {
    choices,
    items: options.map((o) => o.value),
    label: (v: string) => choices.get(v)?.label ?? v,
  }
}

export const Combobox = /* @__PURE__ */ forwardRef<HTMLInputElement, ComboboxProps>(
  function Combobox(
    {
      name,
      options,
      placeholder,
      empty = 'No results',
      triggerLabel = 'Show choices',
      required,
      readOnly,
      disabled,
      value,
      defaultValue,
      onValueChange,
      className,
      size,
      variant,
      popupVariant = 'glass',
      'aria-label': ariaLabel,
      ...field
    },
    ref,
  ) {
    const reset = useResetKey(ref, value !== undefined)
    const { wrap, inputProps, labelId } = useField(field)
    const data = catalog(options)
    return wrap(
      <C.Root<string>
        key={reset.key}
        name={name}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        items={data.items}
        itemToStringLabel={data.label}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next)}
      >
        <C.InputGroup
          {...fieldAppearance(variant, size)}
          className={cx('fc-input-group', className)}
        >
          <C.Input
            {...inputProps}
            className="fc-input"
            ref={reset.ref}
            aria-label={ariaLabel}
            placeholder={placeholder}
          />
          <C.Trigger className="fc-reset fc-step-btn" aria-label={triggerLabel}>
            <Glyph path="m6 9 6 6 6-6" />
          </C.Trigger>
        </C.InputGroup>
        <Results
          labelId={labelId}
          ariaLabel={ariaLabel}
          variant={popupVariant}
          choices={data.choices}
          empty={empty}
        />
      </C.Root>,
    )
  },
)

export const MultiSelect = /* @__PURE__ */ forwardRef<HTMLInputElement, MultiSelectProps>(
  function MultiSelect(
    {
      name,
      options,
      placeholder,
      empty = 'No results',
      triggerLabel = 'Show choices',
      removeLabel = (label) => 'Remove ' + label,
      required,
      readOnly,
      disabled,
      value,
      defaultValue,
      onValueChange,
      className,
      size,
      variant,
      popupVariant = 'glass',
      'aria-label': ariaLabel,
      ...field
    },
    ref,
  ) {
    const reset = useResetKey(ref, value !== undefined)
    const { wrap, inputProps, labelId } = useField(field)
    const data = catalog(options)
    return wrap(
      <C.Root<string, true>
        key={reset.key}
        name={name}
        multiple
        disabled={disabled}
        required={required}
        readOnly={readOnly}
        items={data.items}
        itemToStringLabel={data.label}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next)}
      >
        <C.Chips
          {...fieldAppearance(variant, size)}
          className={cx('fc-input-group fc-chips', className)}
        >
          <C.Value>
            {(selected: string[]) => (
              <>
                {selected.map((key) => (
                  <C.Chip key={key} className="fc-chip">
                    {data.label(key)}
                    {!readOnly && (
                      <C.ChipRemove
                        className="fc-reset fc-focus fc-tag-remove"
                        aria-label={removeLabel(data.label(key))}
                      >
                        <Glyph path="M6 6l12 12M6 18 18 6" />
                      </C.ChipRemove>
                    )}
                  </C.Chip>
                ))}
                <C.Input
                  {...inputProps}
                  className="fc-input"
                  ref={reset.ref}
                  aria-label={ariaLabel}
                  placeholder={!selected.length ? placeholder : undefined}
                />
              </>
            )}
          </C.Value>
          <C.Trigger className="fc-reset fc-step-btn" aria-label={triggerLabel}>
            <Glyph path="m6 9 6 6 6-6" />
          </C.Trigger>
        </C.Chips>
        <Results
          labelId={labelId}
          ariaLabel={ariaLabel}
          variant={popupVariant}
          choices={data.choices}
          empty={empty}
        />
      </C.Root>,
    )
  },
)

export interface AutocompleteProps extends SearchField, Controlled<string> {
  options: readonly string[]
}
/** Free text with suggestions. For a required match use Combobox. */
export const Autocomplete = /* @__PURE__ */ forwardRef<HTMLInputElement, AutocompleteProps>(
  function Autocomplete(
    {
      name,
      options,
      placeholder,
      empty = 'No suggestions',
      required,
      readOnly,
      disabled,
      value,
      defaultValue,
      onValueChange,
      className,
      size,
      variant,
      popupVariant = 'glass',
      'aria-label': ariaLabel,
      ...field
    },
    ref,
  ) {
    const reset = useResetKey(ref, value !== undefined)
    const { wrap, inputProps, labelId } = useField(field)
    const theme = usePortalTheme()
    return wrap(
      <A.Root<string>
        key={reset.key}
        name={name}
        items={options}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next)}
      >
        <A.Input
          {...fieldAppearance(variant, size)}
          {...inputProps}
          ref={reset.ref}
          aria-label={ariaLabel}
          placeholder={placeholder}
          className={cx('fc-input', className)}
        />
        <A.Portal>
          <A.Positioner
            {...theme}
            className="fc-search-position"
            sideOffset={6}
            collisionPadding={10}
          >
            <A.Popup data-variant={popupVariant} className="fc-type fc-search-popup">
              <A.Empty className="fc-search-empty">{empty}</A.Empty>
              <A.List aria-labelledby={ariaLabel ? undefined : labelId} aria-label={ariaLabel}>
                {(item: string) => (
                  <A.Item key={item} value={item} className="fc-item">
                    {item}
                  </A.Item>
                )}
              </A.List>
            </A.Popup>
          </A.Positioner>
        </A.Portal>
      </A.Root>,
    )
  },
)
