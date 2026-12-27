import type { Meta, StoryObj } from '@storybook/react-vite'
import { SplitPane, Box } from '../src'
import { expect, waitFor } from 'storybook/test'
const meta = {
  title: 'Layout/SplitPane',
  component: SplitPane,
  tags: ['autodocs'],
  parameters: {
    wide: true,
    docs: {
      description: {
        component:
          'Give the split a height and an accessible name. Drag the divider or focus it and use the arrow keys. defaultSize is a percentage. onResize reports the first pane after a user resize.',
      },
    },
  },
  args: {
    orientation: 'horizontal',
    'aria-label': 'Resize files',
    style: { height: 240 },
    first: <Box padding={16}>Files</Box>,
    second: <Box padding={16}>Preview</Box>,
  },
} satisfies Meta<typeof SplitPane>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    const bar = canvas.getByRole('separator')
    bar.focus()
    const first = canvas.getByText('Files')
    const width = first.getBoundingClientRect().width
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(first.getBoundingClientRect().width).toBeGreaterThan(width))
  },
}
export const Vertical: Story = { args: { orientation: 'vertical' } }
