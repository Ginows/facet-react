import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator, Flex, Stack } from '../src'

const meta = {
  title: 'Layout/Separator',
  component: Separator,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Mark a change of topic. Set decorative for a visual divider in a group that already has a name.',
      },
    },
  },
  args: { orientation: 'horizontal' },
} satisfies Meta<typeof Separator>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  render: (args) => (
    <Stack>
      Saved projects
      <Separator {...args} />
      Archived projects
    </Stack>
  ),
}
export const Vertical: Story = {
  args: { orientation: 'vertical', decorative: true },
  render: (args) => (
    <Flex>
      Table
      <Separator {...args} />
      Gallery
    </Flex>
  ),
}
