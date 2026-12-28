'use client'
import { fieldAppearance, type FieldAppearance, type SurfaceVariant } from './variants.js'
import { forwardRef } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import * as S from '@radix-ui/react-select'
import { cx, Glyph } from './internal.js'
import { useResetKey } from './state.js'
import { useField, type FieldControl } from './field-control.js'
import { usePortalTheme } from './theme.js'
import type { Option } from './selection.js'

export interface ListSelectProps
  extends Omit<Props<typeof S.Root>, 'children'>, FieldAppearance, FieldControl {
  options: readonly (Option & { textValue?: string })[]
  className?: string
  'aria-label'?: string
  placeholder?: ReactNode
  popupVariant?: SurfaceVariant
}
export const ListSelect = /* @__PURE__ */ forwardRef<HTMLButtonElement, ListSelectProps>(
  function ListSelect(
    {
      className,
      options,
      size,
      variant,
      popupVariant = 'glass',
      placeholder = 'Choose…',
      label,
      error,
      hint,
      id,
      'aria-invalid': invalid,
      'aria-describedby': described,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) {
    const { wrap, inputProps } = useField({
      id,
      label,
      hint,
      error,
      'aria-invalid': invalid,
      'aria-describedby': described,
    })
    const theme = usePortalTheme()
    const reset = useResetKey(ref, props.value !== undefined, props.form)
    return wrap(
      <S.Root key={reset.key} {...props}>
        <S.Trigger
          {...fieldAppearance(variant, size)}
          ref={reset.ref}
          className={cx('fc-input fc-list-select', className)}
          {...inputProps}
          aria-label={ariaLabel}
        >
          <S.Value placeholder={placeholder} />
          <S.Icon asChild>
            <Glyph path="m6 9 6 6 6-6" />
          </S.Icon>
        </S.Trigger>
        <S.Portal>
          <S.Content
            {...theme}
            aria-label={ariaLabel ?? (!label ? 'Options' : undefined)}
            aria-labelledby={label && !ariaLabel ? inputProps.id + '-label' : undefined}
            data-variant={popupVariant}
            className="fc-menu fc-select-popup"
            position="popper"
            sideOffset={6}
            collisionPadding={10}
          >
            <S.Viewport>
              {options.map((o) => (
                <S.Item
                  key={o.value}
                  value={o.value}
                  textValue={o.textValue}
                  disabled={o.disabled}
                  className="fc-item"
                >
                  <S.ItemText>{o.label}</S.ItemText>
                  <S.ItemIndicator className="fc-item-check">
                    <Glyph path="m5 12 4 4L19 6" />
                  </S.ItemIndicator>
                </S.Item>
              ))}
            </S.Viewport>
          </S.Content>
        </S.Portal>
      </S.Root>,
    )
  },
)
