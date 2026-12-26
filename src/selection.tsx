'use client'
import { Optics } from './optics.js'
import { forwardRef, useState } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import * as R from '@radix-ui/react-radio-group'
import * as T from '@radix-ui/react-tabs'
import * as S from '@radix-ui/react-slider'
import { cx } from './internal.js'
export interface Option {
  value: string
  label: ReactNode
  disabled?: boolean
}
export interface GroupProps extends Omit<
  Props<typeof R.Root>,
  'children' | 'orientation' | 'asChild'
> {
  options: readonly Option[]
  'aria-label': string
}
export const RadioGroup = forwardRef<HTMLDivElement, GroupProps>(function RadioGroup(
  { options, className, ...props },
  ref,
) {
  return (
    <R.Root {...props} className={cx('fc-radios', className)} ref={ref}>
      {options.map((o) => (
        <R.Item key={o.value} value={o.value} disabled={o.disabled} className="fc-radio">
          <span aria-hidden="true" />
          {o.label}
        </R.Item>
      ))}
    </R.Root>
  )
})
/** One shared transparent lens moves between the real, selectable labels. */
export const SegmentedControl = forwardRef<HTMLDivElement, GroupProps>(function SegmentedControl(
  { options, className, value, defaultValue, onValueChange, dir, ...props },
  ref,
) {
  const [local, setLocal] = useState(defaultValue)
  const selected = value === undefined ? (local ?? null) : value
  const index = options.findIndex((o) => o.value === selected)
  const geometry = {
    width: 100 / options.length + '%',
    transform: 'translateX(' + (dir === 'rtl' ? -index : index) * 100 + '%)',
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
            <span className="fc-reflection" aria-hidden style={geometry}>
              <Optics strength={9} />
            </span>
          </>
        )}
        {options.map((o) => (
          <R.Item key={o.value} value={o.value} disabled={o.disabled} className="fc-segment">
            {o.label}
          </R.Item>
        ))}
      </div>
    </R.Root>
  )
})
export interface TabsProps extends Omit<
  Props<typeof T.Root>,
  'asChild' | 'children' | 'orientation'
> {
  'aria-label': string
  items: readonly (Option & { content: ReactNode })[]
}
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { items, 'aria-label': name, className, ...props },
  ref,
) {
  return (
    <T.Root {...props} className={cx('fc-tabs', className)} ref={ref}>
      <T.List aria-label={name}>
        {items.map((o) => (
          <T.Trigger key={o.value} value={o.value} disabled={o.disabled}>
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
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  onValueCommit?: (value: number) => void
}
export const Slider = forwardRef<HTMLSpanElement, SliderProps>(function Slider(
  {
    'aria-label': name,
    'aria-valuetext': valueText,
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
      value={value === undefined ? undefined : [value]}
      defaultValue={[defaultValue ?? props.min ?? 0]}
      onValueChange={([v]) => onValueChange?.(v)}
      onValueCommit={([v]) => onValueCommit?.(v)}
    >
      <S.Track className="fc-rail">
        <S.Range />
      </S.Track>
      <S.Thumb aria-label={name} aria-valuetext={valueText} className="fc-thumb">
        <Optics strength={17} />
      </S.Thumb>
    </S.Root>
  )
})
