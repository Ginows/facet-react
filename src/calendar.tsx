'use client'
import { fieldAppearance, type FieldAppearance, type SurfaceVariant } from './variants.js'
import { useState, useMemo } from 'react'
import { DayPicker, type DayPickerProps, type Matcher } from '@daypicker/react'
import { useDirection } from '@radix-ui/react-direction'
import { cx, Glyph } from './internal.js'
import { IconButton } from './surfaces.js'
import { Popover } from './popups.js'
import { useField, type FieldControl } from './field-control.js'
import { useFormValue, useValue, type Controlled } from './state.js'

// Treat calendar dates as civil dates. ISO timestamps would shift the selected
// day for some users. Noon also avoids transitions at local midnight.
function parseDay(input?: string) {
  if (!input || !/^\d{4}-\d{2}-\d{2}$/.test(input)) return
  const date = new Date(input + 'T12:00:00')
  return Number.isFinite(date.getTime()) && formatDay(date) === input ? date : undefined
}
function formatDay(day?: Date) {
  return day
    ? [
        String(day.getFullYear()).padStart(4, '0'),
        String(day.getMonth() + 1).padStart(2, '0'),
        String(day.getDate()).padStart(2, '0'),
      ].join('-')
    : ''
}
interface CalendarRange extends Controlled<string> {
  /** Inclusive bounds and values are YYYY-MM-DD. Use an empty string to clear. */
  min?: string
  max?: string
  weekStartsOn?: DayPickerProps['weekStartsOn']
  locale?: DayPickerProps['locale']
  disabled?: boolean
}
export interface CalendarProps extends CalendarRange {
  'aria-label'?: string
  defaultMonth?: string
  className?: string
  autoFocus?: boolean
  showOutsideDays?: boolean
  /** Give the calendar a fixed reference date for SSR or deterministic previews. */
  today?: string
}
export function Calendar({
  value,
  defaultValue = '',
  onValueChange,
  defaultMonth,
  min,
  max,
  disabled,
  showOutsideDays = true,
  autoFocus = false,
  className,
  weekStartsOn,
  locale,
  today,
  'aria-label': label = 'Calendar',
}: CalendarProps) {
  const [chosen, set] = useValue(value, defaultValue, onValueChange)
  const direction = useDirection()
  const day = parseDay(chosen),
    start = parseDay(min),
    end = parseDay(max)
  const initial = parseDay(defaultMonth) ?? day
  const dayLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(locale?.code ?? 'en', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    [locale?.code],
  )
  const blocked: Matcher[] = []
  if (start) blocked.push({ before: start })
  if (end) blocked.push({ after: end })
  return (
    <DayPicker
      mode="single"
      dir={direction}
      aria-label={label}
      locale={locale}
      today={parseDay(today)}
      labels={{
        labelDayButton: (day, modifiers) =>
          dayLabel.format(day) +
          (modifiers.today ? ', today' : '') +
          (modifiers.selected ? ', selected' : ''),
      }}
      className={cx('fc-calendar fc-type', className)}
      selected={day}
      defaultMonth={initial}
      startMonth={start}
      endMonth={end}
      disabled={disabled ? true : blocked}
      onSelect={(d) => set(formatDay(d))}
      autoFocus={autoFocus}
      weekStartsOn={weekStartsOn}
      showOutsideDays={showOutsideDays}
    />
  )
}

export interface DatePickerProps extends CalendarRange, FieldControl, FieldAppearance {
  'aria-label'?: string
  name?: string
  required?: boolean
  readOnly?: boolean
  className?: string
  calendarLabel?: string
  popupVariant?: SurfaceVariant
}
/** Native typing, validity and form submission, with a matching calendar popup. */
export function DatePicker({
  value,
  defaultValue = '',
  onValueChange,
  min,
  max,
  weekStartsOn,
  locale,
  disabled,
  required,
  readOnly,
  name,
  calendarLabel = 'Choose date',
  popupVariant,
  className,
  size,
  variant,
  'aria-label': ariaLabel,
  ...field
}: DatePickerProps) {
  const [open, toggle] = useState(false)
  const { wrap, inputProps } = useField(field)
  const { ref, current, update } = useFormValue(value, defaultValue, onValueChange)
  return wrap(
    <div {...fieldAppearance(variant, size)} className={cx('fc-input-group fc-date', className)}>
      <input
        type="date"
        className="fc-input"
        aria-label={ariaLabel}
        {...inputProps}
        ref={ref}
        value={current}
        name={name}
        onChange={(event) => update(event.target.value)}
        min={min}
        max={max}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
      />
      <Popover
        variant={popupVariant}
        aria-label={calendarLabel}
        open={open && !disabled && !readOnly}
        onOpenChange={toggle}
        align="end"
        className="fc-datepicker"
        trigger={
          <IconButton
            size="sm"
            className="fc-date-trigger"
            aria-label={calendarLabel}
            disabled={disabled || readOnly}
          >
            <Glyph path="M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2M8 17h2" />
          </IconButton>
        }
      >
        <Calendar
          value={current}
          min={min}
          max={max}
          locale={locale}
          weekStartsOn={weekStartsOn}
          autoFocus
          onValueChange={(date) => {
            update(date)
            toggle(false)
          }}
        />
      </Popover>
    </div>,
  )
}
