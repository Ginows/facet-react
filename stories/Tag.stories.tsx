import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag, Button } from '../src'
import { expect } from 'storybook/test'
import { useState } from 'react'
const meta = {
  title: 'Data display/Tag',
  component: Tag,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use a short keyword with optional removal. For non-text children supply a specific removeLabel.',
      },
    },
  },
  args: { variant: 'soft', children: 'Print design', tone: 'accent' },
} satisfies Meta<typeof Tag>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Removable: Story = {
  render: function Example(args) {
    const [present, set] = useState(true)
    return present ? (
      <Tag {...args} onRemove={() => set(false)} />
    ) : (
      <Button variant="secondary" size="sm" onClick={() => set(true)}>
        Restore
      </Button>
    )
  },
}
export const RemovableInteraction: Story = {
  ...Removable,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Print design' }))
    await expect(canvas.getByText('Restore')).toBeVisible()
    await userEvent.click(canvas.getByText('Restore'))
  },
}

export const Outline: Story = { args: { variant: 'outline' } }
export const Solid: Story = { args: { variant: 'solid', tone: 'accent' } }
