import type { Decorator } from '@storybook/react-vite'
import { prints } from './prints'

/** Leave the preview code focused on the component. The illustration is scenery. */
export function onPrint(index: number, position: 'start' | 'end' | 'inset' = 'inset'): Decorator {
  return (Story) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr)',
        alignItems: position === 'start' ? 'start' : 'end',
        minHeight: 240,
        boxSizing: 'border-box',
        background: 'url("' + prints[index].src + '") center / cover',
        borderRadius: 'var(--facet-panel-radius)',
        padding: position === 'inset' ? 16 : 0,
        overflow: 'hidden',
      }}
    >
      <Story />
    </div>
  )
}
