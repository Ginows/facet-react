import type { Meta, StoryObj } from '@storybook/react-vite'
import { Flex, Button } from '../src'

const meta = {
  title: 'Layout/Flex',
  component: Flex,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Align controls on a row. Turn on wrap to let long labels move onto a fresh line. Numbers are CSS pixels.',
      },
    },
  },
  args: {
    gap: 10,
    wrap: true,
    children: (
      <>
        <Button>New proof</Button>
        <Button variant="secondary">Upload</Button>
        <Button variant="ghost">More</Button>
      </>
    ),
  },
} satisfies Meta<typeof Flex>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
