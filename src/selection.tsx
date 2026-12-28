'use client'
import { type ControlSize, type ControlVariant } from './variants.js'
import { useDirection } from '@radix-ui/react-direction'
import { Optics } from './optics.js'
import { SliderImage } from './projection.js'
import { forwardRef, useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import * as R from '@radix-ui/react-radio-group'
import * as T from '@radix-ui/react-tabs'
import * as S from '@radix-ui/react-slider'
import { cx } from './internal.js'
export interface Option {
  value: string
  label: ReactNode
  disabled?: boolean
  /** Supply a name here when the label is only an icon. */
  'aria-label'?: string
}
export interface GroupProps extends Omit<
  Props<typeof R.Root>,
  'children' | 'orientation' | 'asChild'
> {
  size?: ControlSize
  options: readonly Option[]
  'aria-label': string
}
export interface RadioGroupProps extends GroupProps {
  variant?: 'standard' | 'cards'
  orientation?: 'horizontal' | 'vertical'
}
export const RadioGroup = /* @__PURE__ */ forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup(
    { options, className, size = 'md', variant = 'standard', orientation, ...props },
    ref,
  ) {
    return (
      <R.Root
        {...props}
        data-size={size}
        data-variant={variant}
        orientation={orientation}
        className={cx('fc-radios', className)}
        ref={ref}
      >
        {options.map((o) => (
          <R.Item
            key={o.value}
            value={o.value}
            aria-label={o['aria-label']}
            disabled={o.disabled}
            className="fc-radio"
          >
            <span aria-hidden="true" />
            {o.label}
          </R.Item>
        ))}
      </R.Root>
    )
  },
)
// Keep stationary icons and letters above the filter. Only the traveling
// edge should bend the selection underneath, including on quick reversals.
function Reflection({ geometry }: { geometry: { width: string; transform: string } }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const layer = ref.current!
    const onTransition = (event: TransitionEvent) => {
      if (event.target !== layer || event.propertyName !== 'transform') return
      layer.toggleAttribute('data-moving', event.type === 'transitionrun')
    }
    const names = ['transitionrun', 'transitionend', 'transitioncancel'] as const
    for (const name of names) layer.addEventListener(name, onTransition)
    return () => {
      for (const name of names) layer.removeEventListener(name, onTransition)
    }
  }, [])
  return (
    <span ref={ref} className="fc-reflection" aria-hidden style={geometry}>
      <Optics profile="selection" />
    </span>
  )
}

export interface SegmentedControlProps extends GroupProps {
  variant?: ControlVariant
}
/** One shared transparent lens moves between the real, selectable labels. */
export const SegmentedControl = /* @__PURE__ */ forwardRef<HTMLDivElement, SegmentedControlProps>(
  function SegmentedControl(
    {
      options,
      className,
      variant = 'glass',
      size = 'md',
      value,
      defaultValue,
      onValueChange,
      dir,
      ...props
    },
    ref,
  ) {
    const direction = useDirection(dir)
    const [local, setLocal] = useState(defaultValue)
    const selected = value === undefined ? (local ?? null) : value
    const index = options.findIndex((o) => o.value === selected)
    const geometry = {
      width: 100 / Math.max(1, options.length) + '%',
      transform: 'translateX(' + (direction === 'rtl' ? -index : index) * 100 + '%)',
    }
    return (
      <R.Root
        {...props}
        value={selected}
        onValueChange={(v) => {
          setLocal(v)
          onValueChange?.(v)
        }}
        dir={dir}
        orientation="horizontal"
        data-variant={variant}
        data-size={size}
        className={cx('fc-segments', className)}
        ref={ref}
      >
        <div
          className="fc-lane"
          style={{
            gridTemplateColumns: 'repeat(' + Math.max(1, options.length) + ', minmax(0, 1fr))',
          }}
        >
          {index >= 0 && (
            <>
              <span className="fc-lens" aria-hidden style={geometry} />
              {variant === 'glass' && <Reflection geometry={geometry} />}
            </>
          )}
          {options.map((o) => (
            <R.Item
              key={o.value}
              value={o.value}
              disabled={o.disabled}
              aria-label={o['aria-label']}
              className="fc-segment"
            >
              {o.label}
            </R.Item>
          ))}
        </div>
      </R.Root>
    )
  },
)
export interface TabsProps extends Omit<Props<typeof T.Root>, 'asChild' | 'children'> {
  'aria-label': string
  variant?: 'line' | 'pill'
  items: readonly (Option & { content: ReactNode })[]
}
export const Tabs = /* @__PURE__ */ forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { items, 'aria-label': name, variant = 'line', className, ...props },
  ref,
) {
  return (
    <T.Root {...props} data-variant={variant} className={cx('fc-tabs', className)} ref={ref}>
      <T.List aria-label={name}>
        {items.map((o) => (
          <T.Trigger
            key={o.value}
            aria-label={o['aria-label']}
            value={o.value}
            disabled={o.disabled}
          >
            {o.label}
          </T.Trigger>
        ))}
      </T.List>
      {items.map((o) => (
        <T.Content key={o.value} value={o.value}>
          {o.content}
        </T.Content>
      ))}
    </T.Root>
  )
})
export interface SliderProps extends Omit<
  Props<typeof S.Root>,
  | 'children'
  | 'asChild'
  | 'value'
  | 'defaultValue'
  | 'onValueChange'
  | 'onValueCommit'
  | 'orientation'
> {
  'aria-label': string
  variant?: ControlVariant
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  onValueCommit?: (value: number) => void
}
export const Slider = /* @__PURE__ */ forwardRef<HTMLSpanElement, SliderProps>(function Slider(
  {
    'aria-label': name,
    'aria-valuetext': valueText,
    variant = 'glass',
    className,
    value,
    defaultValue,
    onValueChange,
    onValueCommit,
    ...props
  },
  ref,
) {
  return (
    <S.Root
      {...props}
      ref={ref}
      className={cx('fc-slider', className)}
      name={props.disabled ? undefined : props.name}
      data-variant={variant}
      value={value === undefined ? undefined : [value]}
      defaultValue={[defaultValue ?? props.min ?? 0]}
      onValueChange={([v]) => onValueChange?.(v)}
      onValueCommit={([v]) => onValueCommit?.(v)}
    >
      <S.Track className="fc-rail">
        <S.Range />
      </S.Track>
      <S.Thumb
        aria-label={name}
        aria-valuetext={valueText}
        aria-disabled={props.disabled || undefined}
        className="fc-thumb"
      >
        {variant === 'glass' && (
          <Optics profile="thumb">
            <SliderImage />
          </Optics>
        )}
      </S.Thumb>
    </S.Root>
  )
})

export interface RangeSliderProps extends Omit<
  SliderProps,
  'value' | 'defaultValue' | 'onValueChange' | 'onValueCommit' | 'aria-valuetext'
> {
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number]) => void
  onValueCommit?: (value: [number, number]) => void
  /** Accessible names for the lower and upper thumb. */
  labels: [string, string]
  formatValue?: (value: number) => string
}
export const RangeSlider = /* @__PURE__ */ forwardRef<HTMLSpanElement, RangeSliderProps>(
  function RangeSlider(
    {
      className,
      value,
      defaultValue,
      onValueChange,
      onValueCommit,
      labels,
      formatValue,
      variant = 'glass',
      ...rest
    },
    ref,
  ) {
    const [local, set] = useState<[number, number]>(
      defaultValue ?? [rest.min ?? 0, rest.max ?? 100],
    )
    return (
      <S.Root
        {...rest}
        data-variant={variant}
        name={rest.disabled ? undefined : rest.name}
        className={cx('fc-slider', className)}
        ref={ref}
        value={value}
        defaultValue={defaultValue ?? [rest.min ?? 0, rest.max ?? 100]}
        onValueChange={([a, b]) => {
          set([a, b])
          onValueChange?.([a, b])
        }}
        onValueCommit={([a, b]) => onValueCommit?.([a, b])}
      >
        <S.Track className="fc-rail">
          <S.Range />
        </S.Track>
        {labels.map((label, i) => (
          <S.Thumb
            key={i}
            aria-label={label}
            aria-disabled={rest.disabled || undefined}
            aria-valuetext={formatValue?.((value ?? local)[i])}
            className="fc-thumb"
          >
            {variant === 'glass' && (
              <Optics profile="thumb">
                <SliderImage />
              </Optics>
            )}
          </S.Thumb>
        ))}
      </S.Root>
    )
  },
)
