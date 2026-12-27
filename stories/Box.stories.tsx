import type { Meta, StoryObj } from '@storybook/react-vite'
import { Box, Heading } from '../src'

const meta = {
  title: 'Layout/Box',
  component: Box,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Choose a semantic element and apply local spacing or a themed background without global CSS resets.',
      },
    },
  },
  args: {
    as: 'section',
    padding: 24,
    background: 'surface',
    rounded: true,
    children: <Heading size="sm">Activity</Heading>,
  },
} satisfies Meta<typeof Box>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
