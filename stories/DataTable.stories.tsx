import type { Meta, StoryObj } from '@storybook/react-vite'
import { DataTable, Badge, type DataTableProps } from '../src'
import { expect } from 'storybook/test'
const rows = [
  { name: 'Cove', count: 10, live: true },
  { name: 'Inlet', count: 2, live: false },
  { name: 'Estuary', count: 272, live: true },
  { name: 'Shoal', count: 6, live: false },
]
type Print = (typeof rows)[number]
const meta = {
  title: 'Data display/DataTable',
  component: DataTable<Print>,
  tags: ['autodocs'],
  parameters: {
    wide: true,
    docs: {
      description: {
        component:
          'Sort and page local rows without mutating the source array. Columns use keys from the row type. Use a render function for a custom cell. A third press clears sorting. Use Table for server-managed data.',
      },
    },
  },
  args: {
    variant: 'lines',
    density: 'comfortable',
    caption: 'Print editions',
    rows,
    rowKey: 'name',
    pageSize: 2,
    columns: [
      { key: 'name', header: 'Name', sortable: true },
      { key: 'count', header: 'Prints', sortable: true, align: 'end' },
      {
        key: 'live',
        header: 'Status',
        render: (r) => (
          <Badge tone={r.live ? 'success' : 'neutral'}>{r.live ? 'Live' : 'Draft'}</Badge>
        ),
      },
    ],
  },
} satisfies Meta<DataTableProps<Print>>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const sort = canvas.getByRole('button', { name: 'Prints' })
    await userEvent.click(sort)
    await expect(canvas.getAllByRole('row')[1]).toHaveTextContent('Inlet')
    await expect(sort.parentElement).toHaveAttribute('aria-sort', 'ascending')
    await userEvent.click(sort)
    await expect(canvas.getAllByRole('row')[1]).toHaveTextContent('Estuary')
    await userEvent.click(canvas.getByLabelText('Next page'))
    await expect(canvas.getAllByRole('row')[1]).toHaveTextContent('Shoal')
    await userEvent.click(sort)
    await expect(canvas.getAllByRole('row')[1]).toHaveTextContent('Cove')
  },
}
export const Empty: Story = { args: { rows: [], empty: 'No prints in this edition.' } }

export const Compact: Story = { args: { density: 'compact', variant: 'striped', pageSize: 4 } }
export const Spacious: Story = { args: { density: 'spacious', variant: 'plain' } }
