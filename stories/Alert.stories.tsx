import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from '../src'

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'An inline status. Danger is announced assertively. Use it for errors that need immediate attention.',
      },
    },
  },
  args: { variant: 'soft', tone: 'success', children: 'Your changes are saved.' },
} satisfies Meta<typeof Alert>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Problem: Story = { args: { tone: 'danger', children: 'Unable to save. Try again.' } }

export const Outline: Story = { args: { variant: 'outline' } }
export const Solid: Story = { args: { variant: 'solid' } }
