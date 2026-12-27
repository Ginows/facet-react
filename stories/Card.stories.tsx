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
          'A matte surface for related content. Compose with native headings and your own layout.',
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

export const Outline: Story = { args: { variant: 'outline', padding: 16 } }
export const Soft: Story = { args: { variant: 'soft' } }
export const Plain: Story = { args: { variant: 'plain', padding: 0 } }
