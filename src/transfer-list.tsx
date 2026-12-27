'use client'
import { useState } from 'react'
import { Button } from './surfaces.js'
import { Checkbox } from './fields.js'
import { cx, Glyph } from './internal.js'
import { useFormValue, type Controlled } from './state.js'
import type { Option } from './selection.js'

export interface TransferListProps extends Controlled<string[]> {
  options: readonly Option[]
  name?: string
  disabled?: boolean
  availableLabel?: string
  selectedLabel?: string
  addLabel?: string
  removeLabel?: string
  empty?: string
  className?: string
}
export function TransferList({
  options,
  value,
  defaultValue = [],
  onValueChange,
  disabled,
  className,
  name,
  availableLabel = 'Available',
  selectedLabel = 'Selected',
  addLabel = 'Add',
  removeLabel = 'Remove',
  empty = 'No items',
}: TransferListProps) {
  const [marked, mark] = useState<string[]>([])
  const { current, update, ref } = useFormValue(value, defaultValue, onValueChange, () => mark([]))
  const selected = new Set(current)
  const flags = new Set(marked)
  function pane(chosen: boolean) {
    const shown = options.filter((option) => selected.has(option.value) === chosen)
    const changing = shown.filter((o) => !o.disabled && flags.has(o.value)).map((o) => o.value)
    function move() {
      const remaining = current.filter((v) => !changing.includes(v))
      update(chosen ? remaining : [...current, ...changing])
      mark(marked.filter((v) => !changing.includes(v)))
    }
    return (
      <section className="fc-transfer-pane">
        <strong aria-live="polite">
          {chosen ? selectedLabel : availableLabel} · {shown.length}
        </strong>
        <div className="fc-transfer-options">
          {shown.length ? (
            shown.map((o) => (
              <Checkbox
                key={o.value}
                label={o.label}
                disabled={disabled || o.disabled}
                checked={flags.has(o.value)}
                onChange={(e) =>
                  mark(
                    e.target.checked ? [...marked, o.value] : marked.filter((v) => v !== o.value),
                  )
                }
              />
            ))
          ) : (
            <span className="fc-note">{empty}</span>
          )}
        </div>
        <Button
          variant="secondary"
          size="sm"
          disabled={disabled || !changing.length}
          onClick={move}
        >
          {chosen ? removeLabel : addLabel}
          <Glyph path={chosen ? 'M5 12h14' : 'M5 12h14M12 5v14'} />
        </Button>
      </section>
    )
  }
  return (
    <div className={cx('fc-type fc-transfer', className)}>
      <input type="hidden" ref={ref} />
      {name &&
        current.map((key) => (
          <input key={key} name={name} value={key} type="hidden" disabled={disabled} />
        ))}
      {pane(false)}
      {pane(true)}
    </div>
  )
}
