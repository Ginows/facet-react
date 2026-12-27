import type { Meta, StoryObj } from '@storybook/react-vite'
import { Indicator, Avatar } from '../src'

const meta = {
  title: 'Data display/Indicator',
  component: Indicator,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Attach a count or status dot to a compact object. Give a dot a label when the state adds information.',
      },
    },
  },
  args: { tone: 'danger', count: 12, label: '12 new notes', children: <Avatar name="Mira Park" /> },
} satisfies Meta<typeof Indicator>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Online: Story = { args: { count: undefined, label: 'Online', tone: 'success' } }
export const Capped: Story = { args: { count: 128, label: '128 new notes' } }
