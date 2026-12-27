import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pagination } from '../src'
import { expect } from 'storybook/test'
const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'count is the total number of pages. The current page starts at 1. For server navigation pass an href builder instead of handling onValueChange.',
      },
    },
  },
  args: { count: 12, defaultValue: 1 },
} satisfies Meta<typeof Pagination>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const PlaygroundInteraction: Story = {
  ...Playground,
  tags: ['!dev', '!autodocs', '!manifest'],
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByLabelText('Previous page')).toBeDisabled()
    await userEvent.click(canvas.getByLabelText('Next page'))
    await expect(canvas.getByLabelText('Page 2')).toHaveAttribute('aria-current', 'page')
    await userEvent.click(canvas.getByLabelText('Page 12'))
    await expect(canvas.getByLabelText('Next page')).toBeDisabled()
  },
}
export const NativeLinks: Story = {
  args: { count: 2000, defaultValue: 999, href: (page) => '#edition-' + page },
}
