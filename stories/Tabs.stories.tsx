import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from '../src'

import { expect, screen } from 'storybook/test'
const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Group related panels. Set a defaultValue or control the active panel. Use activationMode manual when loading is expensive.',
      },
    },
  },
  args: {
    'aria-label': 'Workspace',
    defaultValue: 'files',
    items: [
      { value: 'files', label: 'Files', content: 'Three files' },
      { value: 'team', label: 'Team', content: 'Five people' },
    ],
  },
} satisfies Meta<typeof Tabs>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Team' }))
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Five people')
  },
}
