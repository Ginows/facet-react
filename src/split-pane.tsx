'use client'
import { Group, Panel, Separator } from 'react-resizable-panels'
import { useId } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { cx } from './internal.js'

export interface SplitPaneProps extends Omit<Props<'div'>, 'children' | 'onResize'> {
  'aria-label': string
  first: ReactNode
  second: ReactNode
  orientation?: 'horizontal' | 'vertical'
  /** Initial size of the first pane, as a percentage. */
  defaultSize?: number
  /** Minimum size for either pane. Numbers are CSS pixels. */
  minSize?: number | string
  disabled?: boolean
  onResize?: (percent: number) => void
}
export function SplitPane({
  first,
  second,
  'aria-label': label,
  disabled,
  defaultSize = 40,
  minSize = '15%',
  orientation = 'horizontal',
  className,
  onResize,
  ...rest
}: SplitPaneProps) {
  const id = useId()
  const size = Math.max(0, Math.min(100, defaultSize))
  return (
    <Group
      {...rest}
      orientation={orientation}
      disabled={disabled}
      className={cx('fc-split', className)}
      onLayoutChanged={(layout, meta) => {
        if (meta.isUserInteraction) onResize?.(layout[id + '-first'])
      }}
    >
      <Panel id={id + '-first'} minSize={minSize} defaultSize={size + '%'}>
        {first}
      </Panel>
      <Separator aria-label={label} className="fc-split-handle" />
      <Panel id={id + '-second'} minSize={minSize} defaultSize={100 - size + '%'}>
        {second}
      </Panel>
    </Group>
  )
}
