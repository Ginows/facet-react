import type { Meta, StoryObj } from '@storybook/react-vite'
import { DescriptionList, Badge } from '../src'

const meta = {
  title: 'Data display/DescriptionList',
  component: DescriptionList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: { component: 'Present label and value pairs as a semantic description list.' },
    },
  },
  args: {
    items: [
      { label: 'Project', value: 'Tidal range' },
      { label: 'Owner', value: 'Mira Park' },
      { label: 'Visibility', value: <Badge tone="accent">Team only</Badge> },
    ],
  },
} satisfies Meta<typeof DescriptionList>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Stacked: Story = { args: { layout: 'stacked' } }
