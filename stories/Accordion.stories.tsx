import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accordion } from '../src'
import { expect } from 'storybook/test'
const meta = {
  title: 'Surfaces/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Disclose related sections with one open at a time or opt into multiple. Each section needs a stable unique value.',
      },
    },
  },
  args: {
    variant: 'lines',
    items: [
      {
        label: 'Which paper?',
        value: 'paper',
        content: 'We use uncoated stock for soft, tactile prints.',
      },
      {
        label: 'Can I reorder?',
        value: 'reorder',
        content: 'Open the previous edition and select Duplicate.',
      },
    ],
  },
} satisfies Meta<typeof Accordion>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const [a, b] = canvas.getAllByRole('button')
    await userEvent.click(a)
    await expect(a).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(a).toHaveAttribute('aria-expanded', 'false')
    await expect(b).toHaveAttribute('aria-expanded', 'true')
  },
}
export const Several: Story = { args: { multiple: true, defaultValue: ['paper', 'reorder'] } }

export const Cards: Story = { args: { variant: 'cards', defaultValue: 'paper' } }
