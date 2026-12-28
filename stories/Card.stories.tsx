import { onPrint } from './onPrint'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from '../src'

const meta = {
  title: 'Surfaces/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Group related content. Choose glass for a short label over artwork, or a solid background for reading.',
      },
    },
  },
  args: {
    variant: 'raised',
    children: (
      <>
        <strong>Drafts</strong>
        <p>Three studies ready to review.</p>
      </>
    ),
  },
} satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}

export const Glass: Story = { decorators: [onPrint(0)], args: { variant: 'glass' } }
export const Outline: Story = { args: { variant: 'outline', padding: 16 } }
export const Soft: Story = { args: { variant: 'soft' } }
export const Plain: Story = { args: { variant: 'plain', padding: 0 } }
