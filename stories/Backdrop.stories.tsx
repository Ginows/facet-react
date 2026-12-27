import type { Meta, StoryObj } from '@storybook/react-vite'
import { Backdrop, Card } from '../src'

const meta = {
  title: 'Feedback/Backdrop',
  component: Backdrop,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A decorative dimmer for a positioned container. Use Dialog or Drawer when the UI needs to trap focus.',
      },
    },
  },
  args: {},
} satisfies Meta<typeof Backdrop>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  render: (args) => (
    <Card style={{ position: 'relative' }}>
      Still processing
      <Backdrop {...args} />
    </Card>
  ),
}
